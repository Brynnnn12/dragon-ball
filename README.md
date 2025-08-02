# Alam Semesta Dragon Ball

Sebuah aplikasi Next.js yang menampilkan alam semesta Dragon Ball dengan data karakter dan planet.

## Fitur

- 🐉 **Halaman Utama**: Halaman selamat datang yang animatif dengan tema Dragon Ball
- 👥 **Halaman Karakter**: Jelajahi dan temukan karakter-karakter Dragon Ball
- 🌍 **Halaman Planet**: Eksplorasi planet-planet dari alam semesta Dragon Ball
- ⚡ **Animasi**: Animasi yang halus menggunakan Framer Motion
- 📡 **Integrasi API**: Pengambilan data dengan TanStack Query (React Query)
- 🎨 **UI Modern**: Desain responsif dengan Tailwind CSS

## Teknologi yang Digunakan

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animasi**: Framer Motion
- **Pengambilan Data**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **API**: Dragon Ball API

## Struktur Proyek

```
src/
├── app/
│   ├── characters/
│   │   └── page.js          # Halaman daftar karakter
│   ├── planets/
│   │   └── page.js          # Halaman daftar planet
│   ├── globals.css          # Style global
│   ├── layout.js            # Layout utama dengan QueryProvider
│   └── page.js              # Halaman utama
├── components/
│   ├── Header.js            # Header navigasi
│   ├── Hero.js              # Bagian hero untuk halaman utama
│   ├── Footer.js            # Komponen footer
│   ├── Layout.js            # Layout wrapper yang dapat digunakan ulang
│   └── LoadingSpinner.js    # Komponen animasi loading
├── lib/
│   └── api.js               # Fungsi API untuk pengambilan data
└── providers/
    └── QueryProvider.js     # Provider client React Query
```

## Memulai

1. **Install dependensi**:

   ```bash
   npm install
   ```

2. **Jalankan server development**:

   ```bash
   npm run dev
   ```

3. **Buka browser** dan navigasi ke `http://localhost:3000`

## Fungsi API

File `api.js` mencakup fungsi-fungsi untuk:

- `getAllCharacters(limit, page)` - Mengambil semua karakter dengan paginasi opsional
- `getCharacterById(id)` - Mengambil karakter spesifik berdasarkan ID
- `getAllPlanets(limit, page)` - Mengambil semua planet dengan paginasi opsional
- `getPlanetById(id)` - Mengambil planet spesifik berdasarkan ID

## Komponen

### Header

Komponen navigasi dengan link ke halaman-halaman berbeda dan branding Dragon Ball.

### Hero

Bagian hero halaman utama dengan tombol call-to-action yang animatif.

### Footer

Footer sederhana dengan informasi copyright dan branding.

### Kartu Karakter/Planet

Kartu animatif yang menampilkan informasi karakter dan planet dengan gambar dan detail.

## Animasi

Aplikasi menggunakan Framer Motion untuk:

- Transisi halaman
- Animasi masuk komponen
- Loading spinner
- Efek hover
- Animasi list bertingkat

## Kontribusi

1. Fork repository
2. Buat branch fitur
3. Buat perubahan Anda
4. Submit pull request

## Lisensi

Proyek ini untuk tujuan edukasi dan menggunakan Dragon Ball API untuk demonstrasi.
