import express from 'express';
import mongoose from 'mongoose';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from 'passport';
import dotenv from 'dotenv';

import configurePassport from './config/passport.js';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

//SESSION
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI
        }),
        cookie: {
            httpOnly: true,
            maxAge: 1000 * 60 * 60
        }
    })
);


//PASSPORT
app.use(passport.initialize());
app.use(passport.session());

configurePassport(passport);

//ROUTES
app.use('/auth', authRoutes);
app.use('/api', dashboardRoutes);

//HOME
app.get('/', (req, res) => {
    res.sendFile(process.cwd() + '/public/index.html');
});

//DATABASE+SERVER
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');

        app.listen(process.env.PORT, () => {
            console.log(`Server running on http://localhost:${process.env.PORT}`);
        })
    })
    .catch(err => {
        console.log('MongoDB connection error:', err);
    })