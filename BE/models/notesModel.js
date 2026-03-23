const db = require("../config/db");

const getAllNotes = (callback) => {
  const query = "SELECT * FROM notes";
  db.query(query, callback);
};

const createNote = (data, callback) => {
  const query = "INSERT INTO notes (judul, isi) VALUES (?, ?)";
  db.query(query, [data.judul, data.isi], callback);
};

const updateNote = (id, data, callback) => {
  const query = "UPDATE notes SET judul = ?, isi = ? WHERE id = ?";
  db.query(query, [data.judul, data.isi, id], callback);
};

const deleteNote = (id, callback) => {
  const query = "DELETE FROM notes WHERE id = ?";
  db.query(query, [id], callback);
};

module.exports = {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
};