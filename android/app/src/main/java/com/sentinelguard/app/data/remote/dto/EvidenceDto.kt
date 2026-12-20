package com.sentinelguard.app.data.remote.dto

import com.squareup.moshi.Json
import com.squareup.moshi.JsonClass

@JsonClass(generateAdapter = true)
data class EvidenceUploadRequest(
    val imageBase64: String,
    val securityEventId: String? = null,
    val mimeType: String = "image/jpeg",
    val latitude: Double? = null,
    val longitude: Double? = null,
    val takenAt: String? = null
)

@JsonClass(generateAdapter = true)
data class EvidenceDto(
    val id: String,
    @Json(name = "device_id") val deviceId: String,
    @Json(name = "security_event_id") val securityEventId: String? = null,
    @Json(name = "file_type") val fileType: String? = null,
    @Json(name = "file_size") val fileSize: Int? = null,
    @Json(name = "mime_type") val mimeType: String? = null,
    @Json(name = "taken_at") val takenAt: String? = null,
    val latitude: Double? = null,
    val longitude: Double? = null,
    @Json(name = "is_encrypted") val isEncrypted: Boolean = true,
    @Json(name = "created_at") val createdAt: String? = null,
    @Json(name = "device_name") val deviceName: String? = null
)
