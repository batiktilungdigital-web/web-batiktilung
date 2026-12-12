# Menyiapkan panel admin Batik Tilung

Panel berada di `/admin/`. Situs menggunakan Cloudflare Worker dengan static assets di `public/`; `wrangler.jsonc` menghubungkan D1, R2, dan route API. Wrangler Builds dapat membuat binding database dan bucket saat deploy jika akun mengizinkannya.

## 1. Buat database konten

1. Deploy Worker dari repo. Konfigurasi `wrangler.jsonc` meminta D1 bernama `tesweb-content` dengan binding `SITE_CONTENT_DB`; Wrangler akan mencoba membuat resource tersebut.
2. Setelah database tersedia, jalankan `npx wrangler d1 migrations apply tesweb-content --remote` dari terminal yang sudah login ke Cloudflare. Alternatifnya, jalankan isi [`migrations/0001_site_content.sql`](./migrations/0001_site_content.sql) di D1 Console.
3. Jika akun tidak mengizinkan Wrangler membuat D1 otomatis, buat database di Cloudflare Dashboard, lalu tambahkan `database_id` yang diberikan pada binding `SITE_CONTENT_DB` di `wrangler.jsonc`.

Konten awal otomatis dibaca dari `public/content/site.json`. Setelah pertama kali disimpan dari `/admin/`, salinan yang tersimpan di D1 menjadi sumber konten aktif.

## 2. Siapkan penyimpanan gambar

1. Deploy Worker dari repo. Konfigurasi `wrangler.jsonc` meminta bucket binding bernama `SITE_MEDIA`; Wrangler akan mencoba membuat resource tersebut.
2. Jika akun tidak mengizinkan Wrangler membuat bucket otomatis, buat bucket di Cloudflare Dashboard dan isi `bucket_name` pada binding `SITE_MEDIA` di `wrangler.jsonc`.

Upload menerima JPG, PNG, atau WebP sampai 8 MB. Gambar yang tersimpan akan tersedia melalui URL `/media/...`.

## 3. Lindungi panel dengan Cloudflare Access

Di **Zero Trust > Access controls > Applications**, buat aplikasi self-hosted untuk domain situs. Lindungi kedua path ini:

- `/admin*`
- `/api/admin/*`

Buat kebijakan **Allow** yang hanya mencakup alamat email admin. Jangan lindungi `/api/site` atau `/media/*`, karena keduanya dibutuhkan pengunjung website.

Tambahkan Worker environment variables untuk **Production**:

- `CF_ACCESS_TEAM_DOMAIN`: team domain, misalnya `nama-tim.cloudflareaccess.com` (tanpa `https://`).
- `CF_ACCESS_AUD`: Application Audience (AUD) dari aplikasi Access tersebut.
- `ADMIN_EMAIL`: alamat email yang diizinkan mengubah konten.

Kode API memverifikasi tanda tangan token Access, issuer, audience, masa berlaku, dan email. Variabel ini juga perlu ditambahkan ke lingkungan preview jika digunakan.

## 4. Terapkan dan uji

Setelah binding dan variabel terpasang, deploy ulang Worker. Buka `https://fajartestingweb.my.id/admin/`, masuk melalui Access, lalu coba simpan perubahan teks dan unggah gambar. Halaman utama memakai konten terbaru dari D1.

Jika D1 atau R2 belum dikonfigurasi, API admin menampilkan kesalahan yang jelas dan tidak menyimpan perubahan. Halaman publik tetap dapat menggunakan konten awal dari `public/content/site.json`.
