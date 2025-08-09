const express = require('express');
const app = express();
const hbs = require('hbs');
const session = require('express-session');
const nocache = require('nocache');

// Configurations
app.set('view engine', 'hbs');
app.use(express.static('public'));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(nocache());  

// Session Middleware
app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
     cookie: {
        maxAge: 1000 * 60 * 10, // 10 minutes
        secure: false           // true if using https
    }

}));

// Dummy User
const username = "safvan";
const password = "safvan@123";

// Routes

// Root - Show login or home based on session
app.get('/', (req, res) => {
    if (req.session.username) {
        res.render('home');
    } else {
        const msg = req.session.passwordWrong ? "Invalid Credentials" : null;
        req.session.passwordWrong = false; // reset flag
        res.render('login', { msg });
        
    }
});

// Handle Login
app.post('/verify', (req, res) => {
    const inputUser = req.body.username;
    const inputPass = req.body.password;
    const phoneNo = req.body.phoneno;

    if (inputUser === username && inputPass === password) {
        req.session.username = inputUser;
        req.session.passwordWrong = false;

        // Important: Save session before redirect
        req.session.save(() => {
            res.redirect('/home');
            console.log(phoneNo);
        });

    } else {
        req.session.passwordWrong = true;
        res.render('login', { msg: "Invalid Credentials" });
    }
});

// Home - Protected Route
app.get('/home', (req, res) => {
    if (req.session.username) {
        res.render('home',{name:"safvan"});
    } else {
        res.redirect('/');
    }
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log('Session destruction error:', err);
        }
        res.redirect('/');
    });
});

// Server
app.listen(3003, () => {
    console.log("Server is running on http://localhost:3003");
});