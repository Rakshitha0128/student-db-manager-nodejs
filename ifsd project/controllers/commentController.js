const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display all comments
router.get('/', (req, res) => {
    db.all('SELECT * FROM comments', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('comment/index', { comments: rows });
    });
});

// GET route to display a single comment
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM comments WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Comment not found');
            return;
        }
        res.render('comment/single', { comment: row });
    });
});

// GET route to display the form for creating a new comment
router.get('/new', (req, res) => {
    res.render('comment/create');
});

// POST route to handle creating a new comment
router.post('/', (req, res) => {
    const { id,contentId,userId,comment,createdAt,updatedAt } = req.body;
    db.run('INSERT INTO comments (id,contentId,userId,comment,createdAt,updatedAt) VALUES (?, ?, ?, ?, ?, ?)', [id,contentId,userId,comment,createdAt,updatedAt], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/comment/' + this.lastID);
    });
});

// GET route to display the form for editing a comment
router.get('/:id/edit', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM comments WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Comment not found');
            return;
        }
        res.render('comment/edit', { comment: row });
    });
});

// PUT route to handle editing a comment
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { contentId,userId,comment,createdAt,updatedAt } = req.body;
    db.run('UPDATE comments SET contentId = ?, userId = ?, comment = ?, createdAt = ?, updatedAt = ? WHERE id = ?', [ contentId,userId,comment,createdAt,updatedAt], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/comment/' + id);
    });
});

// DELETE route to handle deleting a comment
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM comments WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/comment');
    });
});

module.exports = router;
