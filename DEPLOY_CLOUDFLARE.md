# Panduan Migrasi & Deployment JomKahwin ke Cloudflare Free Hosting

Panduan langkah demi langkah untuk menjalankan **JomKahwin** (`jomkahwin.muxxdev.com`) sepenuhnya di **Cloudflare Free Plan** tanpa bergantung pada telefon Android / Homedroid.

## Seni Bina Cloudflare (100% Free Tier)
- **Cloudflare Pages** — Hosting frontend React + Vite (`dist/`) secara global dengan HTTPS automatik & auto-deploy daripada GitHub.
- **Cloudflare Pages Functions (`functions/`)** — Menjalankan kesemua 12 endpoint `/api/*` dan penstriman audio `/uploads/audio/*` pada domain yang sama (tiada isu CORS).
- **Cloudflare D1 (SQLite)** — Menggantikan `data/db.json` untuk menyimpan semua kad jemputan & RSVP tetamu.
- **Cloudflare R2** — Menggantikan folder `data/uploads/audio/` untuk menyimpan lagu MP3 yang dimuat naik melalui Admin Dashboard (dengan sokongan penstriman `Range / 206` untuk iOS Safari & Android Chrome).

---

## Fasa 1: Cipta Pangkalan Data D1 & Jalankan Skema
1. Log masuk ke [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Pergi ke **Storage & Databases → D1 SQL Database → Create**.
3. Namakan pangkalan data: **`jomkahwin-db`** (lokasi: *Asia-Pacific / Automatic*) → klik **Create**.
4. Buka **`jomkahwin-db`** → tab **Console**, kemudian salin & jalankan SQL daripada:
   - [migrations/0001_init.sql](migrations/0001_init.sql) *(mencipta jadual `weddings` dan `wishes`)*
   - [migrations/0002_seed_existing_data.sql](migrations/0002_seed_existing_data.sql) *(memindahkan rekod sedia ada dengan selamat menggunakan `INSERT OR IGNORE`)*

> **Jika anda mempunyai rekod pelanggan terkini di telefon Homedroid (`data/db.json`):**
> Salin fail `data/db.json` dari Homedroid ke PC anda, kemudian jalankan:
> ```powershell
> node scripts/export-db-to-d1.mjs path\ke\db-homedroid.json migrations\0002_seed_existing_data.sql
> ```
> Selepas itu jalankan kandungan `migrations/0002_seed_existing_data.sql` dalam Console D1 (atau `npx wrangler d1 execute jomkahwin-db --remote --file=migrations/0002_seed_existing_data.sql`).

---

## Fasa 2: Cipta Bucket R2 untuk Muat Naik MP3
1. Di Cloudflare Dashboard, pergi ke **Storage & Databases → R2 Object Storage**.
   *(Nota: Cloudflare Free Tier R2 memberi 10 GB storan & \$0 egress, tetapi memerlukan kaedah pembayaran didaftarkan di Billing untuk mengaktifkan R2 buat kali pertama.)*
2. Klik **Create bucket** → namakan: **`jomkahwin-media`** → klik **Create bucket**.

---

## Fasa 3: Sambungkan GitHub ke Cloudflare Pages
1. Di Cloudflare Dashboard, pergi ke **Workers & Pages → Create → Pages → Connect to Git**.
2. Pilih repositori GitHub: **`azhad-mukriz/jemputan-muxxdev`**.
3. Isi tetapan binaan tepat berikut:
   - **Project name:** `jomkahwin`
   - **Production branch:** `main`
   - **Framework preset:** `Vite` *(atau `None`)*
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Klik **Save and Deploy** (binaan pertama akan menghasilkan URL pratonton seperti `https://jomkahwin.pages.dev`).

---

## Fasa 4: Tetapkan Bindings (D1 & R2) dan Secrets
1. Buka projek Pages **`jomkahwin`** → **Settings → Bindings**:
   - **Add → D1 database:**
     - Variable name: **`DB`**
     - D1 database: **`jomkahwin-db`**
   - **Add → R2 bucket:**
     - Variable name: **`MEDIA_BUCKET`**
     - R2 bucket: **`jomkahwin-media`**
   *(Tetapkan untuk kedua-dua persekitaran **Production** dan **Preview**.)*
2. Pergi ke **Settings → Variables and Secrets → Add** (tandakan **Encrypt / Secret**):
   - **`ADMIN_PASSWORD`** = `<kata-laluan-admin-rahsia-anda>`
   - **`SESSION_SECRET`** = `<rentetan-rawak-panjang-32-aksara-atau-lebih>`
3. Pergi ke tab **Deployments** → klik **Retry deployment** pada deployment terkini supaya bindings & secrets baharu diaktifkan.

---

## Fasa 5: Uji Semuanya di URL Pratonton (`*.pages.dev`)
Sebelum menukar DNS domain sebenar, uji kesemua fungsi berikut di `https://jomkahwin.pages.dev`:
- [ ] Laman utama (`/`) & `/collections` (semua 20 tema `WD001`–`WD020` & penapis kategori)
- [ ] Buka kad penuh `/w/aiman-nurul` (sampul, animasi bunga, borang RSVP, dan cuba *refresh* halaman)
- [ ] Log masuk `/admin` dengan `ADMIN_PASSWORD` baharu anda
- [ ] Cipta/Edit kad & muat naik fail `.mp3` → sahkan audio boleh dimainkan terus di kad
- [ ] Eksport CSV RSVP

---

## Fasa 6: Tukar Domain `jomkahwin.muxxdev.com` daripada Homedroid ke Cloudflare Pages
Apabila semua ujian di Fasa 5 lulus 100%:
1. Pergi ke **Cloudflare Zero Trust → Networks → Tunnels** → buka tunnel Homedroid anda → tab **Public Hostname** → **padamkan** rekod lama `jomkahwin.muxxdev.com` (supaya tidak bertindih dengan DNS Cloudflare Pages; rekod Jellyfin anda tidak terjejas).
2. Kembali ke **Workers & Pages → `jomkahwin` → Custom domains → Set up a custom domain**.
3. Masukkan **`jomkahwin.muxxdev.com`** → klik **Continue → Activate domain**.
4. Cloudflare akan mencipta rekod CNAME & sijil SSL/TLS HTTPS secara automatik dalam 1–2 minit.
5. Matikan servis aplikasi di Homedroid (atau matikan telefon Android) dan sahkan `https://jomkahwin.muxxdev.com` masih beroperasi laju 24/7!
