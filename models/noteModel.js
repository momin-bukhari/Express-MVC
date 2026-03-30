let notes = [
    {
        id: 1,
        title: "Learn Express Basics",
        content: "Understand routing, middleware, and app setup",
        createdAt: 1710000000000
    },
    {
        id: 2,
        title: "MVC Architecture",
        content: "Separate models, views, and controllers properly",
        createdAt: 1710001000000
    },
    {
        id: 3,
        title: "Middleware Practice",
        content: "Implement logger and validation middleware",
        createdAt: 1710002000000
    },
    {
        id: 4,
        title: "Build REST API",
        content: "Create CRUD endpoints using Express",
        createdAt: 1710003000000
    },
    {
        id: 5,
        title: "Debugging",
        content: "Use console logs and test routes with Postman",
        createdAt: 1710004000000
    }
];

// Get all notes
function getAllNotes() {
    return notes;
}

// Add a note
function addNote(id, title, content) {
    let newNote = {
        id: id,
        title: title,
        content: content,
        createdAt: new Date().getTime()
    };

    notes.push(newNote);
    return newNote;
}

// Update a note
function updateNote(id, content) {
    let note = notes.find(note => note.id === id);

    if (!note) return null;

    note.content = content;
    return note;
}

// Delete a note
function deleteNote(id) {
    let index = notes.findIndex(note => note.id === id);

    if (index === -1) return null;

    let deletedNote = notes.splice(index, 1);
    return deletedNote[0];
}

// Export functions
exports.getAllNotes = getAllNotes;
exports.addNote = addNote;
exports.updateNote = updateNote;
exports.deleteNote = deleteNote;