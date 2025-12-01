// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const ragRoutes = require('./routes/ragRoutes'); // Import RAG routes
// const chatRoutes = require('./routes/chatRoutes');
const app = express();
require('dotenv').config();
// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

// Basic route
app.get('/', (req, res) => {
    res.send('API is running');
});
// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
// app.use('/api/chats', chatRoutes);
app.use('/api/rag', ragRoutes); 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
