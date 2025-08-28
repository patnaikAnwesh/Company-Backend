require('dotenv').config(); // Load .env variables

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const companiesRoute = require('./routes/companies');

const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests (e.g., from localhost:3000)
app.use(express.json()); // Parse incoming JSON requests

// Routes
app.use('/api/companies', companiesRoute);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit on DB connection failure so nodemon can retry
  });
