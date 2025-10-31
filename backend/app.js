import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import route from './routes/route.js';
import compiler from './routes/compile.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', route);
app.use("/api", compiler);


export default app;

