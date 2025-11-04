const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

const app = express();
const port = 3000;

// Connect to SQLite database
const db = new sqlite3.Database('./database.db');

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

// Set the views directory
app.set('views', path.join(__dirname, 'views'));
// Set the view engine to EJS
app.set('view engine', 'ejs');

// Include routes
const contentController = require('./controllers/contentController.js');
const userController = require('./controllers/userController.js');
const commentController = require('./controllers/commentController.js');
const analyticsController = require('./controllers/analyticsController.js');
const tagController = require('./controllers/tagController.js');
const categoryController = require('./controllers/categoryController.js');

// Use routes
app.use('/content', contentController);
app.use('/user', userController);
app.use('/comment', commentController);
app.use('/analytics', analyticsController);
app.use('/tag', tagController);
app.use('/category', categoryController);

// Home route
app.get('/', (req, res) => {
    db.all('SELECT * FROM content', (err, contentRows) => {
        if (err) {
            res.status(500).send('Internal Server Error');
            return;
        }
        db.all('SELECT * FROM users', (err, userRows) => {
            if (err) {
                res.status(500).send('Internal Server Error');
                return;
            }
            res.render('index', { content: contentRows, users: userRows });
        });
    });
});

// Handle 404 errors
app.use((req, res, next) => {
    res.status(404).send('Page not found');
});

// Handle server errors
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal Server Error');
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});