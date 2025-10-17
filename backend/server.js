const express = require('express');
const mongoose = require('mongoose');
const app = express();

mongoose.connect('mongodb://mongo-service:27017/microdb')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log(err));

app.get('/data', (req, res) => {
  res.send('Hello from Backend + MongoDB connection OK');
});

app.listen(5000, () => console.log('Backend running on port 5000'));
