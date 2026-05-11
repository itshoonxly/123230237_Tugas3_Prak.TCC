const API_URL = "https://notes-backend-344007205547.asia-southeast2.run.app/api/notes";
let selectedId = null;
let pendingDeleteId = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

function openModal(id) {
  pendingDeleteId = id;
  document.getElementById("modalOverlay").classList.add("active");
}
function closeModal() {
  pendingDeleteId = null;
  document.getElementById("modalOverlay").classList.remove("active");
}
document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
  if (pendingDeleteId !== null) {
    confirmDelete(pendingDeleteId);
    closeModal();
  }
});
document.getElementById("modalOverlay").addEventListener("click", (e) => {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
});

function getNotes() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => renderNotes(data))
    .catch(() => showToast("Gagal memuat catatan."));
}

function renderNotes(data) {
  const notesList = document.getElementById("notesList");
  const emptyState = document.getElementById("emptyState");
  const notesCount = document.getElementById("notesCount");

  notesList.innerHTML = "";
  notesCount.textContent = `${data.length} catatan`;

  if (data.length === 0) {
    emptyState.style.display = "block";
    return;
  }
  emptyState.style.display = "none";

  data.forEach((note, i) => {
    const card = document.createElement("div");
    card.className = "note-item";
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <h4>${escapeHtml(note.judul)}</h4>
      <p>${escapeHtml(note.isi)}</p>
      <div class="note-actions">
        <button class="edit" data-id="${note.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          Edit
        </button>
        <button class="delete" data-id="${note.id}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
          Hapus
        </button>
      </div>
    `;

    const editBtn = card.querySelector(".edit");
    const delBtn  = card.querySelector(".delete");
    editBtn.dataset.judul = note.judul;
    editBtn.dataset.isi   = note.isi;

    editBtn.addEventListener("click", () => {
      editNote(note.id, editBtn.dataset.judul, editBtn.dataset.isi);
    });
    delBtn.addEventListener("click", () => {
      openModal(note.id);
    });

    notesList.appendChild(card);
  });
}

function addNote() {
  const judul = document.getElementById("judul").value.trim();
  const isi   = document.getElementById("isi").value.trim();

  if (!judul || !isi) {
    showToast("⚠️ Judul dan isi wajib diisi");
    return;
  }

  const method = selectedId ? "PUT" : "POST";
  const url    = selectedId ? `${API_URL}/${selectedId}` : API_URL;

  fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ judul, isi })
  })
    .then(res => res.json())
    .then(data => {
      showToast(selectedId ? "✅ Catatan berhasil diperbarui" : "✅ Catatan berhasil disimpan");
      resetForm();
      getNotes();
    })
    .catch(() => showToast("❌ Gagal menyimpan catatan"));
}

function confirmDelete(id) {
  fetch(`${API_URL}/${id}`, { method: "DELETE" })
    .then(res => res.json())
    .then(() => {
      showToast("🗑️ Catatan berhasil dihapus");
      getNotes();
    })
    .catch(() => showToast("❌ Gagal menghapus catatan"));
}

function editNote(id, judul, isi) {
  document.getElementById("judul").value = judul;
  document.getElementById("isi").value   = isi;
  selectedId = id;

  document.getElementById("formLabel").textContent = "Edit Catatan";
  document.getElementById("saveLabel").textContent  = "Perbarui";
  document.getElementById("cancelBtn").style.display = "flex";

  document.querySelector(".form-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  document.getElementById("judul").value = "";
  document.getElementById("isi").value   = "";
  selectedId = null;

  document.getElementById("formLabel").textContent = "Catatan Baru";
  document.getElementById("saveLabel").textContent  = "Simpan";
  document.getElementById("cancelBtn").style.display = "none";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

getNotes();