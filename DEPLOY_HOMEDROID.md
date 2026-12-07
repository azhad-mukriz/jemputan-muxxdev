# Panduan Deployment Homedroid + Cloudflare Tunnel (`jomkahwin.muxxdev.com`)

Panduan ringkas langkah demi langkah untuk menjalankan aplikasi **Kad Kahwin Digital (`jomkahwin.muxxdev.com`)** di **Android Homeserver (Homedroid / Termux)** tanpa bertindih dengan port **Jellyfin** (`8096`).

---

## Kaedah 1 (Disyorkan): Guna Butang **Deployment** Dalam Aplikasi Homedroid

Jika anda menggunakan ciri **Deployment** terbina dalam aplikasi Homedroid, anda tidak perlu mengurus `tmux` secara manual untuk pelayan web.

### Langkah A: Push Projek ke GitHub
Dari terminal di PC anda (`d:\jemputan-muxxdev`):
```powershell
git init
git add .
git commit -m "Initial jomkahwin.muxxdev.com"
git branch -M main
git remote add origin https://github.com/azhad-mukriz/jemputan-muxxdev.git
git push -u origin main
```

### Langkah B: Isi Tetapan Dalam Butang **Deployment** Homedroid

| Medan (Field) | Nilai Disyorkan |
| :--- | :--- |
| **Name** | `jemputan-muxxdev` |
| **Repo URL** | `https://github.com/azhad-mukriz/jemputan-muxxdev.git` |
| **Branch** | `main` |
| **Port** | `4173` *(elak konflik dengan Jellyfin `8096`)* |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` *(menjalankan pelayan API + SPA di port 4173)* |
| **Environment Variables** | `PORT=4173` dan `ADMIN_PASSWORD=<kata-laluan-rahsia-anda>` |

> **Admin Dashboard (`/admin`):**
> - Layari **`https://jomkahwin.muxxdev.com/admin`** untuk mencipta/mengedit kad pelanggan baru, menukar tema warna, menyemak senarai RSVP secara langsung, dan mengeksport CSV untuk Excel.
> - Data kad dan RSVP tetamu disimpan secara automatik dalam fail JSON (`data/db.json`) terus di Homedroid anda. Anda juga boleh menetapkan `DATA_DIR` dalam Environment Variables jika mahu menyimpan fail pangkalan data di luar folder repo.

### Langkah C: Sambungkan ke Cloudflare Tunnel
Rujuk bahagian **Tetapan Cloudflare Zero Trust Dashboard** di bawah untuk memetakan **`jomkahwin.muxxdev.com`** → **`http://localhost:4173`** (atau gunakan tunnel Cloudflare sedia ada yang anda guna untuk Jellyfin — hanya tambah satu lagi **Public Hostname** dalam tunnel yang sama!).

---

## Kaedah 2 (Alternatif Manual): SSH + Skrip `start-homedroid.sh` (`tmux`)

## 1. SSH Masuk ke Homedroid dari PC

Pastikan servis SSH (`sshd`) sudah aktif di Termux/Homedroid dan telefon berada dalam rangkaian Wi-Fi yang sama dengan PC anda.

1. Di telefon Android (Termux), semak nama pengguna dan alamat IP:
   ```bash
   whoami
   ifconfig | grep "inet "
   sshd
   ```
2. Di PC (PowerShell / Terminal), sambung melalui port lalai Termux (`8022`):
   ```bash
   ssh -p 8022 <user>@<android-ip>
   ```
   Contoh:
   ```bash
   ssh -p 8022 u0_a245@192.168.1.50
   ```

---

## 2. Pasang Pakej Diperlukan di Termux / Homedroid

Jalankan arahan berikut sekali sahaja untuk memasang `git`, `nodejs`, `tmux`, dan `cloudflared`:

```bash
pkg update && pkg upgrade -y
pkg install -y git nodejs tmux cloudflared
```

---

## 3. Clone Repo GitHub & Sediakan `.env.homedroid`

1. Clone repositori projek ini ke dalam telefon Android:
   ```bash
   git clone https://github.com/azhad-mukriz/jemputan-muxxdev.git
   cd jemputan-muxxdev
   ```
2. Cipta fail `.env.homedroid` daripada templat contoh:
   ```bash
   cp .env.homedroid.example .env.homedroid
   nano .env.homedroid
   ```
3. Masukkan token Cloudflare Tunnel anda (dari langkah 4 di bawah):
   ```env
   CF_TUNNEL_TOKEN=eyJhIjoi...token_sebenar_anda...
   PORT=4173
   ```
   > **Nota Keselamatan:** Fail `.env.homedroid` telah disenaraikan dalam `.gitignore` supaya token rahsia tidak pernah dimuat naik ke GitHub.

4. Berikan kebenaran laksana (`chmod +x`) dan jalankan skrip satu-arahan:
   ```bash
   chmod +x start-homedroid.sh
   ./start-homedroid.sh
   ```
   Skrip ini akan secara automatik:
   - Menyemak pemasangan `tmux` & `cloudflared`.
   - Menjalankan `git pull`, `npm install`, dan `npm run build` ke folder `dist/`.
   - Memulakan sesi `tmux` bernama **`kadkahwin-web`** (`npx serve -s dist -l 4173`) dengan mod SPA (`-s`) supaya laluan seperti `/w/aiman-nurul` tidak mengeluarkan ralat 404 apabila di-refresh.
   - Memulakan sesi `tmux` bernama **`kadkahwin-tunnel`** untuk menjalankan Cloudflare Tunnel.

---

## 4. Tetapan Cloudflare Zero Trust Dashboard

Untuk menyambungkan domain **`jomkahwin.muxxdev.com`** terus ke pelayan pada port `4173`:

1. Log masuk ke [Cloudflare Zero Trust Dashboard](https://one.dash.cloudflare.com/).
2. Pergi ke **Networks** → **Tunnels** → klik **Create a tunnel** (atau pilih tunnel sedia ada).
3. Pilih jenis penyambung **Cloudflared** dan namakan tunnel (contoh: `homedroid-kadkahwin`).
4. Pada bahagian **Install and run a connector**, salin nilai selepas `--token` dan tampalkan ke dalam `CF_TUNNEL_TOKEN` di fail `.env.homedroid`.
5. Pergi ke tab **Public Hostname** → klik **Add a public hostname** dan isi tetapan tepat berikut:

| Medan (Field) | Nilai (Value) |
| :--- | :--- |
| **Subdomain** | `jomkahwin` |
| **Domain** | `muxxdev.com` |
| **Path** | *(biarkan kosong)* |
| **Service Type** | `HTTP` |
| **URL** | `localhost:4173` |

6. Klik **Save hostname**. Dalam beberapa saat, layari:
   - `https://jomkahwin.muxxdev.com`
   - `https://jomkahwin.muxxdev.com/w/aiman-nurul` *(cuba refresh halaman untuk sahkan SPA routing berjalan lancar tanpa 404)*.

> **Kenapa Port `4173`?** Jellyfin menggunakan port `8096` secara lalai, jadi port `4173` mengelakkan sebarang konflik port di Homedroid anda.

---

## 5. Semak Log `tmux` & Pastikan Homedroid Kekal Aktif

### Semak status dan log `tmux`
- Senaraikan semua sesi latar belakang:
  ```bash
  tmux ls
  ```
- Lihat log pelayan web (`kadkahwin-web`):
  ```bash
  tmux attach -t kadkahwin-web
  ```
- Lihat log Cloudflare Tunnel (`kadkahwin-tunnel`):
  ```bash
  tmux attach -t kadkahwin-tunnel
  ```
- **Cara keluar dari paparan `tmux` tanpa menghentikan servis:**
  Tekan **`Ctrl + B`**, lepaskan, kemudian tekan **`D`** *(detach)*.

### Pastikan Termux / Homedroid tidak "tidur" (Android Doze)
1. Aktifkan wake-lock supaya CPU telefon tidak mematikan proses latar belakang:
   ```bash
   termux-wake-lock
   ```
2. Di **Android Settings → Apps → Termux → Battery**, pilih **Unrestricted** (matikan *Battery Optimization*).
3. Biarkan telefon disambungkan kepada pengecas stabil jika beroperasi 24/7.

---

## 6. Kemas Kini Aplikasi (Update Workflow)

Setiap kali anda menolak (*push*) perubahan kod baharu ke GitHub dari PC, hanya SSH masuk ke Homedroid dan jalankan semula satu arahan ini:

```bash
cd ~/jemputan-muxxdev
./start-homedroid.sh
```

Skrip akan menarik kod terkini, membina semula `dist/`, dan memulakan semula kedua-dua sesi `tmux` secara bersih.
