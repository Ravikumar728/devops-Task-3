const express = require('express');
const app = express();
const axios = require('axios');

app.get('/', async (req, res) => {
  try {
    const response = await axios.get('http://backend-service:5000/data');
    res.send(`<h2>Frontend Service</h2><p>Message from backend: ${response.data}</p>`);
  } catch (err) {
    res.send('<p>Backend not reachable</p>');
  }
});

app.listen(80, () => console.log('Frontend running on port 80'));
