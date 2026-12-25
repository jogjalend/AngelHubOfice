# Kantor AI 3D — Vice City Startup Agency

Aplikasi kantor AI 3D interaktif yang siap di-upload ke GitHub dan di-deploy ke Vercel.

## Struktur Folder
- `public/index.html` — Tampilan Kantor AI 3D (Vice City, 4 pekerja startup + CEO, kamera bebas)
- `api/tugas.js` — Serverless function untuk memanggil Gemini API
- `api/telegram.js` — Serverless function untuk mengirim laporan ke Telegram
- `vercel.json` — Konfigurasi routing halaman utama
- `.env.example` — Contoh Environment Variables yang perlu diisi di Vercel

## Langkah Upload ke GitHub & Deploy ke Vercel
1. Buat repository baru di GitHub (disarankan **Private** jika perlu).
2. Ekstrak file ZIP ini, lalu upload seluruh isinya (`public/`, `api/`, `vercel.json`, `.gitignore`, `.env.example`, `README.md`) ke root repository GitHub.
   **Penting:** Jangan pernah meng-upload API key asli atau file `.env` ke GitHub.
3. Buka Vercel → **Add New Project** → pilih repository GitHub tersebut.
4. Di bagian **Environment Variables**, tambahkan:
   - `APP_PIN` — PIN bebas untuk mengunci akses perintah
   - `GEMINI_API_KEY` — API key dari Google AI Studio
   - `TELEGRAM_BOT_TOKEN` — Token bot dari `@BotFather`
   - `TELEGRAM_CHAT_ID` — Username channel/grup (misal `@AngelHubDB`) atau ID chat angka
5. Klik **Deploy**. Setelah selesai, buka URL Vercel kamu → klik **Telegram** untuk mengisi `APP_PIN` → ketik `Andi: buat struktur landing page kopi` atau tekan **Kerjakan tugas**.
