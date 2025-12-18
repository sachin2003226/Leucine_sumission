const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/equipment-tracker';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Equipment Schema
const equipmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Machine', 'Vessel', 'Tank', 'Mixer']
  },
  status: {
    type: String,
    required: true,
    enum: ['Active', 'Inactive', 'Under Maintenance']
  },
  lastCleanedDate: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

const Equipment = mongoose.model('Equipment', equipmentSchema);

// Routes

// GET all equipment
app.get('/api/equipment', async (req, res) => {
  try {
    const equipment = await Equipment.find().sort({ createdAt: -1 });
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching equipment', error: error.message });
  }
});

// GET single equipment by ID
app.get('/api/equipment/:id', async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching equipment', error: error.message });
  }
});

// POST new equipment
app.post('/api/equipment', async (req, res) => {
  try {
    const { name, type, status, lastCleanedDate } = req.body;

    // Validation
    if (!name || !type || !status || !lastCleanedDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if date is not in the future
    if (new Date(lastCleanedDate) > new Date()) {
      return res.status(400).json({ message: 'Last cleaned date cannot be in the future' });
    }

    const equipment = new Equipment({
      name,
      type,
      status,
      lastCleanedDate
    });

    const savedEquipment = await equipment.save();
    res.status(201).json(savedEquipment);
  } catch (error) {
    res.status(400).json({ message: 'Error creating equipment', error: error.message });
  }
});

// PUT update equipment
app.put('/api/equipment/:id', async (req, res) => {
  try {
    const { name, type, status, lastCleanedDate } = req.body;

    // Validation
    if (!name || !type || !status || !lastCleanedDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if date is not in the future
    if (new Date(lastCleanedDate) > new Date()) {
      return res.status(400).json({ message: 'Last cleaned date cannot be in the future' });
    }

    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      { name, type, status, lastCleanedDate },
      { new: true, runValidators: true }
    );

    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    res.json(equipment);
  } catch (error) {
    res.status(400).json({ message: 'Error updating equipment', error: error.message });
  }
});

// DELETE equipment
app.delete('/api/equipment/:id', async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(req.params.id);
    
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }

    res.json({ message: 'Equipment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting equipment', error: error.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});