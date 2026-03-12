const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const API_URL = "https://legalcasemanagement-3.onrender.com/api/cases";

// Get all cases
async function getAllCases() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch cases");
    const data = await response.json();
    console.log(data); // Replace with UI rendering
  } catch (error) {
    console.error("Error fetching cases:", error);
  }
}

// Get a single case by ID
async function getCaseById(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error("Failed to fetch case");
    const data = await response.json();
    console.log(data); // Replace with UI rendering
  } catch (error) {
    console.error("Error fetching case:", error);
  }
}

// Create a new case
async function createCase(newCase) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCase),
    });
    if (!response.ok) throw new Error("Failed to create case");
    const data = await response.json();
    console.log("Created case:", data);
  } catch (error) {
    console.error("Error creating case:", error);
  }
}

// Update a case
async function updateCase(id, updatedCase) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedCase),
    });
    if (!response.ok) throw new Error("Failed to update case");
    const data = await response.json();
    console.log("Updated case:", data);
  } catch (error) {
    console.error("Error updating case:", error);
  }
}

// Example usage
getAllCases();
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
