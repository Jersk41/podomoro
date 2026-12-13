# podomoro

Aplikasi pomodoro berbasis React dengan tema "vibe coding", yaitu bekerja dengan bantuan asisten AI. Selain timer, aplikasi menyediakan catatan tujuan prompt, daftar halusinasi AI yang pernah dijumpai, pengingat istirahat, dan statistik sesi. Seluruh data disimpan di `localStorage` browser; tidak ada server atau akun.

## Fitur

- Timer dengan tiga mode: fokus (25 menit), istirahat (5 menit), dan istirahat panjang (15 menit). Tombol mulai/jeda, reset, dan pemilih mode. Pergantian mode dikunci saat timer berjalan atau sudah berjalan sebagian.
- Pengaturan durasi tiap mode dalam menit (dikunci dengan aturan yang sama).
- Pelacak tujuan: satu kolom teks untuk tujuan prompt yang sedang dikerjakan.
- Catatan halusinasi: menambah dan menghapus catatan output AI yang keliru, lengkap dengan jam pencatatan.
- Pengingat istirahat: kalimat pengingat (tinjau diff, periksa impor paket, minum, peregangan, dan sejenisnya) yang tampil kecuali saat sesi fokus sedang berjalan.
- Statistik: jumlah sesi selesai, total menit fokus, dan tingkat "vibe" (Chilling, Vibing, Elite) berdasarkan jumlah sesi.
- Persistensi: statistik, tujuan, catatan halusinasi, dan durasi tersimpan di `localStorage` dengan kunci `vibe-coding-pomodoro-storage`. Status timer tidak disimpan.

Setelah sesi fokus selesai, aplikasi berpindah ke mode istirahat tanpa memulai timer. Istirahat panjang dipilih manual.

## Menjalankan

Butuh Node.js (CI memakai versi 22) dan npm.

```sh
npm ci
npm run dev       # server pengembangan Vite
```

## Build dan lint

```sh
npm run lint
npm run build     # tsc -b lalu vite build; hasil di dist/
npm run preview   # menyajikan hasil build secara lokal
```

## Teknologi

- React 19 dan TypeScript
- Vite
- Tailwind CSS 4 (plugin `@tailwindcss/vite`)
- Zustand (state dan persistensi `localStorage`)
- lucide-react (ikon)
- ESLint dengan typescript-eslint dan eslint-plugin-react-hooks

## CI dan deploy

- `.github/workflows/ci.yml`: instal, lint, dan build pada setiap push ke `main` dan pull request.
- `.github/workflows/pages.yml`: build dan deploy ke GitHub Pages. Dijalankan manual (`workflow_dispatch`) dan hanya berfungsi setelah GitHub Pages diaktifkan dengan sumber "GitHub Actions" di pengaturan repo. Build memakai `BASE_PATH=/<nama-repo>/` agar aset ditemukan di sub-path.

## Lisensi

MIT. Lihat `LICENSE`.
