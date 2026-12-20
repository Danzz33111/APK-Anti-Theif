# SENTINEL GUARD

**Sistem Keamanan Anti-Pencurian Smartphone + Pelacakan GPS Real-Time**

## Status Pengembangan

| Fase | Deskripsi                                      | Status      |
|------|------------------------------------------------|-------------|
| 1    | Arsitektur, Database, Backend Auth & Device    | ✅ Selesai  |
| 2    | Aplikasi Android + Registrasi Perangkat        | ✅ Selesai  |
| 3    | Pelacakan GPS & Sinkronisasi                   | ✅ Selesai  |
| 4    | Kejadian Keamanan & Notifikasi                 | ✅ Selesai  |
| 5    | Bukti Kamera                                   | ✅ Selesai  |
| 6    | Web Dashboard + Peta                           | ⏳ Berikutnya |
| 7    | Optimasi Realme C67 & Pengujian                | -           |
| 8    | Deployment Produksi & Dokumentasi Final        | -           |

---

## Cara Menjalankan Backend

```bash
cp .env.example .env
# Edit .env
docker compose up -d --build
```

Backend: `http://localhost:3000`

## Android

Buka folder `android` di Android Studio.  
Untuk device fisik, ganti `BASE_URL` di `app/build.gradle.kts` ke IP komputer kamu.

## Fitur yang sudah ada

- Auth JWT + Refresh Token
- Registrasi perangkat
- PIN aplikasi + deteksi gagal 3x → security event
- GPS Foreground Service (Normal / Alert mode)
- Offline location queue
- Security events API
- Evidence upload (terenkripsi AES, max 10 per event)

---

**Catatan:** Semua fitur mengikuti batasan resmi Android.
