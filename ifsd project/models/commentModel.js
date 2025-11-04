const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Define functions for comment management

// Function to get all comments for a specific content
function getAllCommentsForContent(contentId, callback) {
    db.all('SELECT * FROM comments WHERE contentId = ?', [contentId], (err, rows) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, rows);
    });
}

// Function to add a new comment
function addComment(contentId, userId, comment, callback) {
    db.run('INSERT INTO comments (id,contentId,userId,comment,createdAt,updatedAt) VALUES (?, ?, ?, ?, ?, ?)', [id,contentId,userId,comment,createdAt,updatedAt], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null, this.lastID);
    });
}

// Function to update an existing comment
function updateComment(commentId, comment, callback) {
    db.run('UPDATE comments SET comment = ? WHERE id = ?', [text, commentId], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
}

// Function to delete a comment
function deleteComment(commentId, callback) {
    db.run('DELETE FROM comments WHERE id = ?', [commentId], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
}

module.exports = {
    getAllCommentsForContent,
    addComment,
    updateComment,
    deleteComment
};
