import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import "./env.js"
import userRoutes from './routes/userRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import Authrouter from './routes/AuthRoutes.js';
import cookieParser from 'cookie-parser';

import "./config/passport.js"
import cors from "cors"
import passport from 'passport';
const app = express();




connectDB();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());
app.use('/api/users', userRoutes)
app.use('/api/profile', profileRoutes)
app.use("/api/auth", Authrouter);
app.get('/', (req,res)=>
{
    res.send('Hello world');
})

app.listen(3000, ()=>
{
    console.log('server running on port 3000')
})