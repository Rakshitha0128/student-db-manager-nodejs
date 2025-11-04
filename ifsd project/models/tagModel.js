const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Function to get all tags
const getAllTags = (callback) => {
    db.all('SELECT * FROM tags', (err, rows) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, rows);
        }
    });
};

// Function to get a tag by ID
const getTagById = (id, callback) => {
    db.get('SELECT * FROM tags WHERE id = ?', [id], (err, row) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, row);
        }
    });
};

// Function to create a new tag
const createTag = (name, callback) => {
    db.run('INSERT INTO tags (name) VALUES (?)', [name], function(err) {
        if (err) {
            callback(err);
        } else {
            callback(null, this.lastID);
        }
    });
};

// Function to update a tag
const updateTag = (id, name, callback) => {
    db.run('UPDATE tags SET name = ? WHERE id = ?', [name, id], function(err) {
        if (err) {
            callback(err);
        } else {
            callback(null, this.changes);
        }
    });
};

// Function to delete a tag
const deleteTag = (id, callback) => {
    db.run('DELETE FROM tags WHERE id = ?', [id], function(err) {
        if (err) {
            callback(err);
        } else {
            callback(null, this.changes);
        }
    });
};

module.exports = {
    getAllTags,
    getTagById,
    createTag,
    updateTag,
    deleteTag
};
