# 📝 Aplikasi To-Do List Interaktif (Pengembangan Web Berbasis Klien)
## Informasi Tugas

| Detail | Keterangan |
| :--- | :--- |
| **Nama Mahasiswa** | Gion |
| **NIM** | [Masukkan NIM Anda Di Sini] |
| **Mata Kuliah** | Pengembangan Web Berbasis Klien |
| **Dosen Pengampu** | [Masukkan Nama Dosen Pengampu] |
| **Luaran Tugas** | Aplikasi To-Do List Interaktif Berbasis Klien |
| **Teknologi** | HTML5, CSS3, JavaScript Native (Vanilla JS) |

---

## 💡 Deskripsi Aplikasi

Aplikasi To-Do List ini adalah implementasi sisi klien (client-side) murni yang dibangun tanpa menggunakan *framework* JavaScript atau *library*. Aplikasi ini dirancang untuk melatih pemahaman dalam integrasi **HTML, CSS, dan JavaScript** serta konsep penting **Manipulasi DOM**, **Event Handling**, dan **DOM Traversal**.

### Fitur Fungsionalitas:

1.  **Menambah Tugas Baru:** Pengguna dapat memasukkan tugas melalui *form* pop-up yang muncul ketika tombol **+** diklik. Dilengkapi validasi sederhana (input tidak boleh kosong).
2.  **Menandai Selesai:** Tugas dapat ditandai selesai dengan mencentang *checkbox*. Tampilan tugas akan berubah (teks dicoret) menggunakan CSS *class* `.completed`.
3.  **Menghapus Tugas:** Tugas dapat dihapus secara permanen dari daftar menggunakan tombol ikon tempat sampah di sebelah kanan item tugas.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini sangat mudah dijalankan karena berjalan sepenuhnya di sisi klien (*browser*).

1.  **Kloning Repositori:**
    ```bash
    git clone [https://www.andarepository.com/](https://www.andarepository.com/)
    ```
2.  **Navigasi:** Masuk ke folder proyek.
3.  **Jalankan:** Buka file **`index.html`** di *browser* modern (Chrome, Firefox, Edge, dll.).

---

## 🌳 Struktur Proyek dan Implementasi Kunci

Aplikasi ini terdiri dari tiga file utama:

| File | Peran | Konsep Kunci yang Diterapkan |
| :--- | :--- | :--- |
| **`index.html`** | Struktur (View) | Membuat kerangka dasar, termasuk `form` input dan `ul` daftar tugas. |
| **`style.css`** | Tampilan (Styling) | Menata layout, mendefinisikan *custom checkbox* dan *styling* untuk tugas yang **sudah selesai** (`.completed`). |
| **`script.js`** | Logika (Interactivity) | **DOM Manipulation** (`createElement`), **Event Handling** (`submit`, `change`, `click`), dan **DOM Traversal** (`.parentElement`) untuk mengelola *list*. |

### Contoh DOM Traversal:
* Saat tombol hapus diklik, JavaScript menggunakan `.parentElement` pada tombol tersebut untuk menemukan elemen `<li>` induk dan menghapusnya dari DOM.

---

**Terima kasih telah meninjau tugas ini.**