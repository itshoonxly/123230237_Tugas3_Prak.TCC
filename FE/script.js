const API_URL = "http://localhost:3000/api/notes";
let selectedId = null;

function getNotes() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const notesList = document.getElementById("notesList");
      notesList.innerHTML = "";

      data.forEach(note => {
        notesList.innerHTML += `
          <div class="note-item">
            <h4>${note.judul}</h4>
            <p>${note.isi}</p>
            <div class="note-actions">
            <button class="edit" onclick="editNote(${note.id}, '${note.judul}', '${note.isi}')">Edit</button>
            <button class="delete" onclick="deleteNote(${note.id})">Hapus</button>
            </div>
          </div>
        `;
      });
    });
}

function addNote() {
  const judul = document.getElementById("judul").value;
  const isi = document.getElementById("isi").value;

  if (!judul || !isi) {
    alert("Judul dan isi wajib diisi");
    return;
  }

  if (selectedId) {
    fetch(`${API_URL}/${selectedId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ judul, isi })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        resetForm();
        getNotes();
      });
  } 
  else {
    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ judul, isi })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        resetForm();
        getNotes();
      });
  }
}

function deleteNote(id) {
  if (!confirm("Yakin ingin menghapus catatan?")) return;

  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      getNotes();
    })
    .catch(err => console.error(err));
}

function editNote(id, judul, isi) {
  document.getElementById("judul").value = judul;
  document.getElementById("isi").value = isi;

  selectedId = id;
}

function resetForm() {
  document.getElementById("judul").value = "";
  document.getElementById("isi").value = "";
  selectedId = null;
}

getNotes();