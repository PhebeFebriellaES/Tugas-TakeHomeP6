const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("todoList");

// Ambil data dari localStorage (jika ada)
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Fungsi untuk menampilkan daftar todo
function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo.text;
    if (todo.completed) li.classList.add("completed");

    // Klik item -> tandai selesai
    li.addEventListener("click", () => toggleComplete(index));

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // mencegah toggleComplete saat klik tombol
      deleteTodo(index);
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
  localStorage.setItem("todos", JSON.stringify(todos)); // Simpan otomatis
}

// Tambah todo
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (value === "") {
    errorMessage.textContent = "tidak boleh kosong!";
    input.classList.add("invalid");
    input.classList.remove("valid");
    return;
  }

  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  todos.push({ text: value, completed: false });
  input.value = "";
  renderTodos();
});

// Tandai selesai
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Hapus todo
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Render awal
renderTodos();
