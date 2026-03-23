const notesModel = require("../models/notesModel");

const getNotes = (req, res) => {
  notesModel.getAllNotes((err, results) => {
    if (err) {
      res.status(500).json({ message: "Error ambil data" });
    } else {
      res.json(results);
    }
  });
};

const createNote = (req, res) => {
  const { judul, isi } = req.body;

  if (!judul || !isi) {
    return res.status(400).json({ message: "Judul dan isi wajib diisi" });
  }

  notesModel.createNote({ judul, isi }, (err, result) => {
    if (err) {
      res.status(500).json({ message: "Gagal menambahkan note" });
    } else {
      res.status(201).json({ message: "Note berhasil ditambahkan" });
    }
  });
};

const updateNote = (req, res) => {
  const id = req.params.id;
  const { judul, isi } = req.body;

  if (!judul || !isi) {
    return res.status(400).json({ message: "Judul dan isi wajib diisi" });
  }

  notesModel.updateNote(id, { judul, isi }, (err, result) => {
    if (err) {
      res.status(500).json({ message: "Gagal update note" });
    } else {
      res.json({ message: "Note berhasil diupdate" });
    }
  });
};

const deleteNote = (req, res) => {
  const id = req.params.id;

  notesModel.deleteNote(id, (err, result) => {
    if (err) {
      res.status(500).json({ message: "Gagal hapus note" });
    } else {
      res.json({ message: "Note berhasil dihapus" });
    }
  });
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};