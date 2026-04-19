# 🛒 E-Commerce Paket Data - Technical Test

Proyek ini adalah implementasi aplikasi pemilihan paket data menggunakan **React.js** untuk memenuhi kriteria tes teknis seleksi developer.

## 🚀 Fitur Utama
* **Authentication & Middleware**: Sistem login menggunakan **Zustand** untuk state management dan Protected Route untuk membatasi akses halaman Dashboard.
* **Core Features**: 
    * Menampilkan daftar paket data secara dinamis dari API.
    * Filter berdasarkan beberapa Provider (Telkomsel, Indosat, XL).
    * Pagination dengan menampilkan 4 item di setiap halaman (Next & Previous).
* **Engineering Quality**: 
    * Implementasi **Skeleton Loading** saat pengambilan data.
    * Penanganan **Empty State** jika data tidak ditemukan.
    * Integrasi **JSON Server 1.0** dengan penanganan struktur data objek.
* **UI/UX**: Menggunakan **Tailwind CSS** untuk tampilan yang bersih, modern, dan responsif.

## 🛠️ Stack Teknologi
* **Frontend**: React.js (Vite)
* **State Management**: Zustand
* **Styling**: Tailwind CSS (via CDN)
* **Routing**: React Router DOM v6
* **Database (Mock API)**: JSON Server

## 📋 Prasyarat
Pastikan Anda sudah menginstal:
* [Node.js](https://nodejs.org/) (Versi 16 ke atas)
* npm atau yarn

## ⚙️ Cara Menjalankan Proyek

### 1. Clone & Install
```bash
# Masuk ke folder proyek
cd ecommerce-paket-data

# Install dependensi
npm install