require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('../models/Company');

const sample = [
  { name: 'SoftWave Labs', industry: 'IT', location: 'Bengaluru', foundedYear: 2016, employees: 120 },
  { name: 'GreenFoods', industry: 'Food', location: 'Mumbai', foundedYear: 2012, employees: 500 }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Company.deleteMany({});
    await Company.insertMany(sample);
    console.log("Seeded sample companies");
    process.exit();
  })
  .catch(err => console.error(err));
