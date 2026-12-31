// Konfigurasi opsional sinkronisasi otomatis artikel dari Google Sheets (Publish to web -> CSV).
// Biarkan kosong untuk tetap memakai daftar artikel bawaan di src/data/articles.ts.
// Atau isi variabel environment VITE_ARTICLES_SHEET_CSV_URL di Vercel.
export const ARTICLES_SHEET_CSV_URL: string =
  import.meta.env.VITE_ARTICLES_SHEET_CSV_URL || '';
