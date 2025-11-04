const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('C:/Users/Dell/Desktop/1240_DBMS/preranabs/database.sqlite');

// GET route to display analytics data
router.get('/', (req, res) => {
    // Example query to get analytics data
    db.all('SELECT * FROM analytics', (err, rows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.render('analytics/index', { analytics: rows });
    });
});

// GET route to display a specific analytics entry
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM analytics WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        if (!row) {
            res.status(404).send('Analytics entry not found');
            return;
        }
        res.render('analytics/single', { analytics: row });
    });
});

// POST route to handle creating a new analytics entry
router.post('/', (req, res) => {
    const { id,pageName,views } = req.body;
    db.run('INSERT INTO analytics (id,pageName,views) VALUES (?, ?, ?)', [id,pageName,views], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/analytics/' + this.lastID);
    });
});

// PUT route to handle updating an analytics entry
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { pageName,views } = req.body;
    db.run('UPDATE analytics SET pageName = ?, views = ? WHERE id = ?', [id,pageName,views], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/analytics/' + id);
    });
});

// DELETE route to handle deleting an analytics entry
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM analytics WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        res.redirect('/analytics');
    });
});

module.exports = router;
