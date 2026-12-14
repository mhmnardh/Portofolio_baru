# Portfolio Craft — Next.js

Konversi dari `portfolio_craft_engineering_showcase.html` menjadi Next.js App Router + TypeScript.

## Menjalankan project
1. Install Node.js versi 20.9 atau lebih baru.
2. Ekstrak ZIP, lalu buka folder ini di VS Code.
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka http://localhost:3000

## Build production
```bash
npm run build
npm start
```

## Struktur
- `app/page.tsx` — halaman portfolio dan interaksi React.
- `app/globals.css` — styling responsif, tema burgundy, animasi.
- `app/layout.tsx` — metadata dan root layout.

## Kustomisasi sebelum deploy
- Ubah nama, deskripsi, email, dan link sosial di `app/page.tsx`.
- Ubah data project pada array `projects`.
- Letakkan CV PDF milikmu di `public/cv.pdf` agar tombol Download CV berfungsi.
- Ganti URL demo dan repository tiap project sesuai link sebenarnya.

Catatan: project contoh dalam HTML asal dipertahankan sebagai konten demo. Pastikan deskripsi/status/link project disesuaikan dengan project nyata sebelum dipublikasikan.
