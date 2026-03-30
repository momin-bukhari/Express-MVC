const Note = require('../models/noteModel');

exports.getNotes = (req, res) => {
    const notes = Note.getAllNotes();
    res.status(200).json(notes);
};

exports.createNote = (req, res) => {
    const { title, content } = req.body;

    const newNote = Note.addNote(Date.now(), title, content);

    res.status(201).json({
        message: "Note created",
        note: newNote
    });
};

exports.updateNote = (req, res) => {
    const id = parseInt(req.params.id);
    const { content } = req.body;

    const updatedNote = Note.updateNote(id, content);

    if (!updatedNote) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json({
        message: "Note updated",
        note: updatedNote
    });
};

exports.deleteNote = (req, res) => {
    const id = parseInt(req.params.id);

    const deletedNote = Note.deleteNote(id);

    if (!deletedNote) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json({
        message: "Note deleted",
        note: deletedNote
    });
};