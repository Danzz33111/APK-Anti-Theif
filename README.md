# SENTINEL GUARD

**Sistem Keamanan Anti-Pencurian Smartphone + Pelacakan GPS Real-Time**

## Status Pengembangan

| Fase | Deskripsi                                      | Status      |
|------|------------------------------------------------|-------------|
| 1    | Arsitektur, Database, Backend Auth & Device    | ✅ Selesai  |
| 2    | Aplikasi Android + Registrasi Perangkat        | ✅ Selesai  |
| 3    | Pelacakan GPS & Sinkronisasi                   | ⏳ Berikutnya |
| 4    | Kejadian Keamanan & Notifikasi                 | -           |
| 5    | Bukti Kamera                                   | -           |
| 6    | Web Dashboard + Peta                           | -           |
| 7    | Optimasi Realme C67 & Pengujian                | -           |
| 8    | Deployment Produksi & Dokumentasi Final        | -           |

---

## FASE 1 — Backend

- PostgreSQL schema lengkap
- Node.js + Express + TypeScript
- JWT + Refresh Token (dengan rotasi)
- Register / Login / Logout / Me
- Registrasi perangkat + Heartbeat
- Docker Compose
- Rate limiting, Helmet, CORS, validasi Zod

**Jalankan:**
```bash
cp .env.example .env
# Edit .env
docker compose up -d --build
```

Backend: `http://localhost:3000`

---

## FASE 2 — Aplikasi Android

### Yang sudah dibuat:

- Proyek Android Studio (Kotlin + Jetpack Compose)
- Clean Architecture + MVVM + Hilt
- Splash → Welcome → Login / Register
- Sistem PIN aplikasi (terpisah dari kunci layar)
- Deteksi percobaan PIN gagal (siap untuk FASE 4)
- Secure storage (EncryptedSharedPreferences)
- Integrasi API ke backend FASE 1
- Registrasi perangkat otomatis setelah login/register
- Dashboard perlindungan utama (status)
- Tema Dark Futuristic (sesuai spesifikasi)

### Cara membuka di Android Studio

1. Buka Android Studio
2. **Open** → pilih folder `android`
3. Tunggu Gradle sync selesai
4. Pastikan backend sudah berjalan
5. **Penting untuk device fisik**:  
   Di `app/build.gradle.kts` ganti `BASE_URL` dari `http://10.0.2.2:3000/` menjadi IP komputer kamu
6. Jalankan di emulator atau Realme C67

---

**Catatan penting:**  
Semua fitur mengikuti batasan resmi Android. Tidak ada klaim kemampuan yang tidak didukung sistem.
