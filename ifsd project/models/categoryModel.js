// Import SQLite3
const sqlite3 = require('sqlite3').verbose();

// Connect to the database (assuming it's named database1.sqlite)
const db = new sqlite3.Database('./database.db');

// Create categories table if not exists
db.run(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
)`);

// Model functions
const categoriesModel = {
    // Function to get all categories
    getAll: (callback) => {
        db.all('SELECT * FROM categories', (err, rows) => {
            if (err) {
                callback(err, null);
                return;
            }
            callback(null, rows);
        });
    },

    // Function to get a category by id
    getById: (id, callback) => {
        db.get('SELECT * FROM categories WHERE id = ?', [id], (err, row) => {
            if (err) {
                callback(err, null);
                return;
            }
            callback(null, row);
        });
    },

    // Function to create a new category
    create: (name, callback) => {
        db.run('INSERT INTO categories (name) VALUES (?, ?)', [name], function(err) {
            if (err) {
                callback(err);
                return;
            }
            callback(null, this.lastID);
        });
    },

    // Function to update a category
    update: (id, name, callback) => {
        db.run('UPDATE categories SET name = ? WHERE id = ?', [name, id], function(err) {
            if (err) {
                callback(err);
                return;
            }
            callback(null);
        });
    },

    // Function to delete a category
    delete: (id, callback) => {
        db.run('DELETE FROM categories WHERE id = ?', [id], function(err) {
            if (err) {
                callback(err);
                return;
            }
            callback(null);
        });
    }
};

// Export the model
module.exports = categoriesModel;
