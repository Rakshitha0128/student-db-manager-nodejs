const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display all tags
router.get('/', (req, res) => {
    db.all('SELECT * FROM tags', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('tag/index', { tags: rows });
    });
});

// GET route to display a single tag
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM tags WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Tag not found');
            return;
        }
        res.render('tag/single', { tag: row });
    });
});

// Other routes for creating, editing, and deleting tags...

module.exports = router;
