import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usersRouter from './routes/users';

/**
 * Entry point for the backend API. It wires middleware, health checks, and the CRUD router.
 */
dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 5000;

// Core middleware: CORS for the Next.js frontend and JSON body parsing for CRUD payloads.
app.use(cors());
app.use(express.json());

// Lightweight health probe used by deployment platforms / smoke tests.
app.get('/health', (_req, res) => {
	res.json({ status: 'ok' });
});

// All user CRUD endpoints live under /users.
app.use('/users', usersRouter);

app.listen(port, () => {
	console.log(`Backend listening on http://localhost:${port}`);
});


