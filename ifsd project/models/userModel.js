const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Function to get all users from the database
const getAllUsers = (callback) => {
    db.all('SELECT * FROM users', (err, rows) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, rows);
    });
};

// Function to get a single user by ID from the database
const getUserById = (id, callback) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, row);
    });
};

// Function to create a new user in the database
const createUser = (userData, callback) => {
    const { id,username,email,password,createdAt,updatedAt } = userData;
    db.run('INSERT INTO users (id,username,email,password,createdAt,updatedAt) VALUES (?, ?, ?, ?, ?, ?)', [id, username, email, password], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null, this.lastID);
    });
};

// Function to update a user in the database
const updateUser = (id, userData, callback) => {
    const { username,email,password,createdAt,updatedAt } = userData;
    db.run('UPDATE users SET username = ?, email = ?, password = ?, createdAt = ?, updatedAt = ? WHERE id = ?', [username,email,password,createdAt,updatedAt,id], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
};

// Function to delete a user from the database
const deleteUser = (id, callback) => {
    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
