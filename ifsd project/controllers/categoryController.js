const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display all categories
router.get('/', (req, res) => {
    db.all('SELECT * FROM categories', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('category/index', { categories: rows });
    });
});

// GET route to display a single category
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM categories WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Category not found');
            return;
        }
        res.render('category/single', { category: row });
    });
});

// Other routes for creating, editing, and deleting categories...

module.exports = router;
