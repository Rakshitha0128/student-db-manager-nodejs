const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display all content
router.get('/', (req, res) => {
    db.all('SELECT * FROM content', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('content/index', { content: rows });
    });
});

// GET route to display a single piece of content
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM content WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Content not found');
            return;
        }
        res.render('content/single', { content: row });
    });
});

// GET route to display the form for creating new content
router.get('/new', (req, res) => {
    res.render('content/create');
});

// POST route to handle creating new content
router.post('/', (req, res) => {
    const { id, title, body, authorId, category, createdAt, updatedAt } = req.body;
    db.run('INSERT INTO content (id, title, body, authorId, category, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)', [id, title, body, authorId, category, createdAt, updatedAt], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/content/' + this.lastID);
    });
});

// GET route to display the form for editing content
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM content WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Content not found');
            return;
        }
        res.render('content/single', { content: row });
    });
});


// PUT route to handle editing content
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { title, body, authorId, category, createdAt, updatedAt } = req.body;
    db.run('UPDATE content SET title = ?, body = ?, authorId = ?, category = ?, createdAt = ?, updatedAt = ? WHERE id = ?', [title, body, authorId, category, createdAt, updatedAt, id], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/content/' + id);
    });
});

// DELETE route to handle deleting content
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM content WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/content');
    });
});

module.exports = router;
