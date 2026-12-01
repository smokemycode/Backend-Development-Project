// Entry point: loads secrets, connects to DB, and starts the server
import 'dotenv/config';
import express from 'express';
import connectDB from './config/connection.js';
import userRoutes from './routes/api/userRoutes.js';
import projectRoutes from './routes/api/projectRoutes.js';
import taskRoutes from './routes/api/taskRoutes.js';

// Create the app and set the port
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Use the user routes for any requests to /api/users
app.use('/api/users', userRoutes);

// Use the project routes for any requests to /api/projects
app.use('/api/projects', projectRoutes);

// Use the task routes for any requests to /api/tasks
app.use('api', taskRoutes);

// Test route
app.get('/', (req, res) => {
    res.json({ message: '🌍 Taskmaster API is running!' });
});

// Start the server once the database connection is open
connectDB().then(() => {
    app.listen(PORT, () => console.log(`🌍 Server is running on http://localhost:${PORT}`));
});