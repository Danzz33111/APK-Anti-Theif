package com.sentinelguard.app.data.repository

import android.graphics.Bitmap
import android.util.Base64
import com.sentinelguard.app.data.local.SecurePreferences
import com.sentinelguard.app.data.remote.ApiService
import com.sentinelguard.app.data.remote.dto.EvidenceUploadRequest
import java.io.ByteArrayOutputStream
import java.time.Instant
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class EvidenceRepository @Inject constructor(
    private val api: ApiService,
    private val prefs: SecurePreferences
) {

    suspend fun uploadBitmap(
        bitmap: Bitmap,
        securityEventId: String? = null,
        latitude: Double? = null,
        longitude: Double? = null,
        quality: Int = 85
    ): Result<Unit> {
        val deviceUuid = prefs.deviceUuid ?: return Result.Error("Perangkat belum terdaftar")

        val stream = ByteArrayOutputStream()
        bitmap.compress(Bitmap.CompressFormat.JPEG, quality, stream)
        val bytes = stream.toByteArray()
        val base64 = Base64.encodeToString(bytes, Base64.NO_WRAP)

        return try {
            val response = api.uploadEvidence(
                deviceUuid,
                EvidenceUploadRequest(
                    imageBase64 = base64,
                    securityEventId = securityEventId,
                    mimeType = "image/jpeg",
                    latitude = latitude,
                    longitude = longitude,
                    takenAt = Instant.now().toString()
                )
            )
            if (response.success) Result.Success(Unit)
            else Result.Error(response.message ?: "Gagal mengunggah bukti")
        } catch (e: Exception) {
            Result.Error(e.message ?: "Kesalahan jaringan saat upload bukti")
        }
    }
}
