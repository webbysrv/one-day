const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Goal = require('../models/Goal');

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
let isConnected = false;
const connectDB = async () => {
    if (isConnected) return;
    if (mongoose.connections[0].readyState) {
        isConnected = true;
        return;
    }
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        isConnected = true;
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
    }
};

// Middleware to ensure DB is connected
app.use(async (req, res, next) => {
    await connectDB();
    next();
});

// Routes
// GET /api/goals?date=YYYY-MM-DD
app.get('/api/goals', async (req, res) => {
    try {
        const { date } = req.query;
        if (!date) return res.status(400).json({ error: 'Date is required' });

        const goals = await Goal.find({ date });
        res.json(goals);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// POST /api/goals
app.post('/api/goals', async (req, res) => {
    try {
        const { text, date } = req.body;
        if (!text || !date) return res.status(400).json({ error: 'Text and Date are required' });

        // Check if max 3 goals reached
        const count = await Goal.countDocuments({ date });
        if (count >= 3) return res.status(400).json({ error: 'Max 3 goals per day' });

        const newGoal = new Goal({ text, date });
        await newGoal.save();
        res.status(201).json(newGoal);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// PUT /api/goals/:id (Toggle complete)
app.put('/api/goals/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { completed } = req.body;

        const goal = await Goal.findByIdAndUpdate(
            id,
            { completed },
            { new: true }
        );

        if (!goal) return res.status(404).json({ error: 'Goal not found' });
        res.json(goal);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// GET /api/history (Grouped by date)
app.get('/api/history', async (req, res) => {
    try {
        const history = await Goal.aggregate([
            {
                $group: {
                    _id: "$date",
                    total: { $sum: 1 },
                    completed: { $sum: { $cond: ["$completed", 1, 0] } }
                }
            },
            { $sort: { _id: -1 } }, // Descending date
            { $limit: 30 } // Last 30 days
        ]);
        res.json(history);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// For local dev
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
