const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Function to get all content
function getAllContent(callback) {
    db.all('SELECT * FROM content', (err, rows) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, rows);
    });
}

// Function to get a single piece of content by id
function getContentById(id, callback) {
    db.get('SELECT * FROM content WHERE id = ?', [id], (err, row) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, row);
    });
}

// Function to create new content
function createContent(content, callback) {
    const { id, title, body, authorId, category, createdAt, updatedAt } = content;
    db.run('INSERT INTO content (id,title,body,authorId,category,createdAt,updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)', [id, title, body, authorId, category, createdAt, updatedAt], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null, this.lastID);
    });
}

// Function to update content
function updateContent(id, content, callback) {
    const { title,body,authorId,category,createdAt,updatedAt } = content;
    db.run('UPDATE content SET title = ?, body = ?, authorId = ?, category = ?, createdAt = ?, updatedAt = ? WHERE id = ?', [id,title,body,authorId,category,createdAt,updatedAt], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
}

// Function to delete content
function deleteContent(id, callback) {
    db.run('DELETE FROM content WHERE id = ?', [id], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
}

module.exports = {
    getAllContent,
    getContentById,
    createContent,
    updateContent,
    deleteContent
};
