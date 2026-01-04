const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const API_URL = 'http://localhost:5038/api/cases';

// GET all cases via API (backend)
app.get('/api/cases', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET a single case by ID via API
app.get('/api/cases/:id', async (req, res) => {
  const caseId = req.params.id;
  try {
    const response = await axios.get(`${API_URL}/${caseId}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new case via API (backend)
app.post('/api/cases', async (req, res) => {
  try {
    const response = await axios.post(API_URL, req.body);
    res.status(201).json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE / EDIT a case by ID via API
app.put('/api/cases/:id', async (req, res) => {
  const caseId = req.params.id;
  try {
    const response = await axios.put(`${API_URL}/${caseId}`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Node.js client running at http://localhost:3000');
});
