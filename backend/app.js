const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const floorRoutes = require('./routes/floorRoutes')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/floors', floorRoutes)

// Test API
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Hotel Management API is running'
    });
});

module.exports = app;
