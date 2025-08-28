// routes/companies.js
const express = require('express');
const router = express.Router();
const Company = require('../models/Company');

// Create company
router.post('/', async (req, res) => {
  try {
    const company = new Company(req.body);
    const saved = await company.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all companies with filters
router.get('/', async (req, res) => {
  try {
    const filters = {};

    if (req.query.name) filters.name = { $regex: req.query.name, $options: 'i' };
    if (req.query.industry) filters.industry = req.query.industry;
    if (req.query.location) filters.location = req.query.location;
    if (req.query.size) filters.size = req.query.size;

    const companies = await Company.find(filters);
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get distinct industries
router.get('/industries', async (req, res) => {
  try {
    const industries = await Company.distinct('industry');
    res.json(industries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get distinct locations
router.get('/locations', async (req, res) => {
  try {
    const locations = await Company.distinct('location');
    res.json(locations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get company by ID
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ error: 'Not found' });
    res.json(company);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update company
router.put('/:id', async (req, res) => {
  try {
    const updated = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete company
router.delete('/:id', async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
