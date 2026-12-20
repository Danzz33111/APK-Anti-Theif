import { query } from '../config/database';

export interface LocationInput {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  altitude?: number | null;
  speed?: number | null;
  bearing?: number | null;
  batteryLevel?: number | null;
  isMocked?: boolean;
  recordedAt: string;
}

export class LocationService {
  async saveLocation(deviceUuid: string, userId: string, data: LocationInput) {
    const device = await query(
      'SELECT id FROM devices WHERE id = $1 AND user_id = $2 AND is_active = true',
      [deviceUuid, userId]
    );

    if (device.rows.length === 0) {
      const error: any = new Error('Perangkat tidak ditemukan atau tidak aktif');
      error.status = 404;
      throw error;
    }

    const result = await query(
      `INSERT INTO locations
        (device_id, latitude, longitude, accuracy, altitude, speed, bearing, battery_level, is_mocked, recorded_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        deviceUuid,
        data.latitude,
        data.longitude,
        data.accuracy ?? null,
        data.altitude ?? null,
        data.speed ?? null,
        data.bearing ?? null,
        data.batteryLevel ?? null,
        data.isMocked ?? false,
        data.recordedAt,
      ]
    );

    await query(`UPDATE devices SET last_seen_at = NOW() WHERE id = $1`, [deviceUuid]);

    await query(
      `INSERT INTO device_status (device_id, battery_level, is_online, last_sync_at, recorded_at)
       VALUES ($1, $2, true, NOW(), NOW())
       ON CONFLICT (device_id) DO UPDATE SET
         battery_level = COALESCE(EXCLUDED.battery_level, device_status.battery_level),
         is_online = true,
         last_sync_at = NOW(),
         recorded_at = NOW()`,
      [deviceUuid, data.batteryLevel ?? null]
    );

    return result.rows[0];
  }

  async getLatest(deviceUuid: string, userId: string) {
    const result = await query(
      `SELECT l.* FROM locations l
       JOIN devices d ON d.id = l.device_id
       WHERE l.device_id = $1 AND d.user_id = $2
       ORDER BY l.recorded_at DESC LIMIT 1`,
      [deviceUuid, userId]
    );
    return result.rows[0] || null;
  }

  async getHistory(deviceUuid: string, userId: string, limit = 100, offset = 0) {
    const result = await query(
      `SELECT l.* FROM locations l
       JOIN devices d ON d.id = l.device_id
       WHERE l.device_id = $1 AND d.user_id = $2
       ORDER BY l.recorded_at DESC LIMIT $3 OFFSET $4`,
      [deviceUuid, userId, limit, offset]
    );
    return result.rows;
  }

  async saveBatch(deviceUuid: string, userId: string, locations: LocationInput[]) {
    const results = [];
    for (const loc of locations) {
      try {
        const saved = await this.saveLocation(deviceUuid, userId, loc);
        results.push(saved);
      } catch (e) {
        console.error('Failed to save location in batch', e);
      }
    }
    return results;
  }
}

export const locationService = new LocationService();
