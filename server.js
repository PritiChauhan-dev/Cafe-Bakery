
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static('public'));

// Connect to MongoDB
connectDB();

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to MOMs Cafe & Bakery API!');
});

// Start server
const PORT = process.env.PORT ;

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});
