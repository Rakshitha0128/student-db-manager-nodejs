const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display all users
router.get('/', (req, res) => {
    db.all('SELECT * FROM users', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('user/index', { users: rows });
    });
});

// GET route to display a single user
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('User not found');
            return;
        }
        res.render('user/single', { user: row });
    });
});

// GET route to display the form for creating a new user
router.get('/new', (req, res) => {
    res.render('user/create');
});

// POST route to handle creating a new user
router.post('/', (req, res) => {
    const { id,username,email,password,createdAt,updatedAt } = req.body;
    db.run('INSERT INTO users (id,username,email,password,createdAt,updatedAt) VALUES (?, ?, ?, ?, ?, ?)', [id,username,email,password,createdAt,updatedAt], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/user/' + this.lastID);
    });
});

// GET route to display the form for editing a user
router.get('/:id/edit', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('User not found');
            return;
        }
        res.render('user/edit', { user: row });
    });
});

// PUT route to handle editing a user
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const {username,email,password,createdAt,updatedAt } = req.body;
    db.run('UPDATE users SET username = ?, email = ?, password = ?, createdAt = ?, updatedAt = ? WHERE id = ?', [id,username,email,password,createdAt,updatedAt], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/user/' + id);
    });
});

// DELETE route to handle deleting a user
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/user');
    });
});

module.exports = router;
