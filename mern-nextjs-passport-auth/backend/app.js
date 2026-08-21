import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/connectdb.js'
import passport from 'passport';
import userRoutes from './routes/userRoutes.js'
import './config/passport-jwt-strategy.js'
import setTokensCookies from './utils/setTokensCookies.js';
import './config/google-strategy.js'    // Added for google auth

const app = express()
const port = process.env.PORT || 8000
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://localhost:27017"
const FRONTEND_HOST = process.env.FRONTEND_HOST || "http://localhost:3000"

// CORS Policy Configuration
const corsOptions = {
  origin: [FRONTEND_HOST, "http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions))

// Health Check Endpoints
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    name: 'AuthVault MERN Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'healthy', database: 'connected' });
});

// Database Connection
connectDB(DATABASE_URL)

// JSON
app.use(express.json())

// Passport Middleware
app.use(passport.initialize());

// Cookie Parser
app.use(cookieParser())

// Load Routes
app.use("/api/user", userRoutes)

// Google Auth Routes
app.get('/auth/google',
  passport.authenticate('google', { session: false, scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_HOST}/account/login` }),
  (req, res) => {

    // Access user object and tokens from req.user
    const { user, accessToken, refreshToken, accessTokenExp, refreshTokenExp } = req.user;
    setTokensCookies(res, accessToken, refreshToken, accessTokenExp, refreshTokenExp)

    // Successful authentication, redirect home.
    res.redirect(`${process.env.FRONTEND_HOST}/user/profile`);
  });

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`)
})