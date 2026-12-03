# Caesar Cipher Encryption & Decryption

Aplikasi web sederhana untuk mendemonstrasikan enkripsi, dekripsi, dan analisis _brute-force_ pada Caesar Cipher. Seluruh pemrosesan berjalan langsung di browser (_client-side_) tanpa server atau dependensi backend.

## Fitur

- **Enkripsi Caesar Cipher**: Menggeser huruf alfabet (`A-Z`, `a-z`) menggunakan slider pergeseran `1` hingga `25`, dengan angka, spasi, dan tanda baca tetap dipertahankan.
- **Dekripsi Brute Force**: Menampilkan seluruh 25 kemungkinan hasil dekripsi dari `Shift 01` hingga `Shift 25` untuk membantu menemukan teks asli.
- **Perpindahan Mode**: Beralih antara mode Enkripsi dan Dekripsi dalam satu tampilan.
- **Salin Cepat**: Menyalin hasil enkripsi maupun kandidat hasil _brute-force_ langsung ke clipboard.

## Tentang Caesar Cipher

Caesar Cipher adalah teknik substitusi klasik yang menggeser setiap huruf pada _plaintext_ sejauh jumlah langkah tertentu dalam alfabet.

Contoh pergeseran:

- `HELLO` menjadi `KHOOR` (pergeseran `+3`)
- `WORLD` menjadi `BTWQI` (pergeseran `+5`)

Karena hanya memiliki 25 kemungkinan kunci pergeseran yang berbeda, metode ini tidak aman untuk kebutuhan produksi dan ditujukan sebagai sarana pembelajaran dasar kriptografi.

## Teknologi

- HTML
- CSS
- JavaScript

## Penggunaan

1. Unduh atau clone repositori ini.
2. Buka berkas `index.html` langsung di browser.

## Lisensi

Proyek ini dirilis di bawah lisensi MIT. Lihat berkas [LICENSE](LICENSE) untuk detail selengkapnya.
