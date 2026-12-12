# Menyiapkan panel admin Batik Tilung

Panel berada di `/admin/`. API penulisan tidak akan aktif sampai Cloudflare Access, D1, dan R2 selesai dikonfigurasi.

## 1. Buat database konten

1. Di Cloudflare Dashboard, buka **Workers & Pages > D1 SQL Database** dan buat database.
2. Buka tab **Console** database tersebut dan jalankan isi [`migrations/0001_site_content.sql`](./migrations/0001_site_content.sql).
3. Buka project Pages situs ini, lalu **Settings > Functions > D1 database bindings**.
4. Tambahkan binding dengan nama `SITE_CONTENT_DB` dan pilih database tadi.

Konten awal otomatis dibaca dari `content/site.json`. Setelah pertama kali disimpan dari `/admin/`, salinan yang tersimpan di D1 menjadi sumber konten aktif.

## 2. Siapkan penyimpanan gambar

1. Buat bucket R2, misalnya `batik-tilung-media`.
2. Di project Pages, buka **Settings > Functions > R2 bucket bindings**.
3. Tambahkan binding bernama `SITE_MEDIA` dan pilih bucket tadi.

Upload menerima JPG, PNG, atau WebP sampai 8 MB. Gambar yang tersimpan akan tersedia melalui URL `/media/...`.

## 3. Lindungi panel dengan Cloudflare Access

Di **Zero Trust > Access controls > Applications**, buat aplikasi self-hosted untuk domain situs. Lindungi kedua path ini:

- `/admin*`
- `/api/admin/*`

Buat kebijakan **Allow** yang hanya mencakup alamat email admin. Jangan lindungi `/api/site` atau `/media/*`, karena keduanya dibutuhkan pengunjung website.

Pada project Pages, tambahkan environment variables untuk **Production**:

- `CF_ACCESS_TEAM_DOMAIN`: team domain, misalnya `nama-tim.cloudflareaccess.com` (tanpa `https://`).
- `CF_ACCESS_AUD`: Application Audience (AUD) dari aplikasi Access tersebut.
- `ADMIN_EMAIL`: alamat email yang diizinkan mengubah konten.

Kode API memverifikasi tanda tangan token Access, issuer, audience, masa berlaku, dan email. Variabel ini juga perlu ditambahkan ke **Preview** jika ingin menguji preview deployment.

## 4. Terapkan dan uji

Setelah binding dan variabel terpasang, deploy ulang project Pages. Buka `https://fajartestingweb.my.id/admin/`, masuk melalui Access, lalu coba simpan perubahan teks dan unggah gambar. Halaman utama memakai konten terbaru dari D1.

Jika D1 atau R2 belum dikonfigurasi, API admin menampilkan kesalahan yang jelas dan tidak menyimpan perubahan. Halaman publik tetap dapat menggunakan konten awal dari `content/site.json`.
