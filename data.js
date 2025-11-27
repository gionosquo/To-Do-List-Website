// To-Do List Gion - Final Version
// 1. Ambil Elemen-Elemen DOM Penting
const todoList = document.getElementById('todo-list');
const openFormBtn = document.getElementById('open-form-btn');
const inputPopup = document.getElementById('input-popup');
const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const cancelBtn = document.getElementById('cancel-btn');

// --- Fungsi Utama untuk Membuat Item Tugas Baru ---
function createNewTaskElement(taskText) {
    // 1. Buat elemen <li>
    const listItem = document.createElement('li');
    listItem.classList.add('todo-item');

    // 2. Buat elemen Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');

    // 3. Buat elemen Span untuk teks tugas
    const taskSpan = document.createElement('span');
    taskSpan.classList.add('task-text');
    taskSpan.textContent = taskText;

    // 4. Buat Tombol Hapus (dengan ikon Font Awesome)
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>'; // Menggunakan ikon

    // 5. Gabungkan semua elemen ke dalam <li>
    listItem.appendChild(checkbox);
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteBtn);

    // --- Tambahkan Event Listeners pada Item yang Baru Dibuat ---

    // Event Selesai (Centang)
    checkbox.addEventListener('change', function() {
        // DOM Traversal: Dari checkbox, cari elemen parent (<li>)
        const parentLi = checkbox.parentElement; 
        
        // Toggle Class: Tambahkan atau hapus class 'completed'
        parentLi.classList.toggle('completed');
    });

    // Event Hapus
    deleteBtn.addEventListener('click', function() {
        // DOM Traversal: Dari tombol hapus, cari elemen parent (<li>)
        const parentLi = deleteBtn.parentElement; 
        
        // Hapus elemen <li> dari daftar
        parentLi.remove(); 
    });

    return listItem;
}


// --- Event Handling untuk Pop-up dan Form ---

// Buka Pop-up Input Tugas
openFormBtn.addEventListener('click', function() {
    inputPopup.classList.add('active');
    taskInput.focus(); // Langsung fokus ke input
});

// Tutup Pop-up (Tombol Batal)
cancelBtn.addEventListener('click', function() {
    inputPopup.classList.remove('active');
    todoForm.reset(); // Kosongkan input
});

// Tambah Tugas (Event Submit Form)
todoForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah reload halaman

    const taskText = taskInput.value.trim();

    // Validasi Sederhana: Input tidak boleh kosong
    if (taskText !== "") {
        // Panggil fungsi pembuat elemen
        const newTask = createNewTaskElement(taskText);
        
        // DOM Manipulation: Masukkan elemen baru ke dalam <ul>
        todoList.appendChild(newTask);

        // Reset dan Tutup Pop-up
        todoForm.reset(); 
        inputPopup.classList.remove('active');
    } else {
        alert("Nama tugas tidak boleh kosong!");
    }
});