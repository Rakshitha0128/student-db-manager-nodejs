const sqlite3 = require('sqlite3').verbose();

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Function to get analytics data
const getAnalyticsData = (callback) => {
    db.all('SELECT * FROM analytics', (err, rows) => {
        if (err) {
            callback(err, null);
            return;
        }
        callback(null, rows);
    });
};

// Function to add analytics data
const addAnalyticsData = (data, callback) => {
    const { id,pageName,views } = data;
    db.run('INSERT INTO analytics (id,pageName,views) VALUES (?, ?, ?)', [id,pageName,views], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
};

// Function to update analytics data
const updateAnalyticsData = (data, callback) => {
    const { id,pageName,views } = data;
    db.run('UPDATE analytics SET pageName = ?, views = ? WHERE id = ?', [id,pageName,views], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
};

// Function to delete analytics data
const deleteAnalyticsData = (id, callback) => {
    db.run('DELETE FROM analytics WHERE id = ?', [id], function(err) {
        if (err) {
            callback(err);
            return;
        }
        callback(null);
    });
};

module.exports = {
    getAnalyticsData,
    addAnalyticsData,
    updateAnalyticsData,
    deleteAnalyticsData
};
