const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// GET all cases (READ)
app.get('/api/cases', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM cases ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET single case by ID (READ)
app.get('/api/cases/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM cases WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    // Also get evidence for this case
    const [evidence] = await db.query('SELECT * FROM evidence WHERE case_id = ?', [req.params.id]);
    
    res.json({ ...rows[0], evidence });
  } catch (error) {
    console.error('Error fetching case:', error);
    res.status(500).json({ error: error.message });
  }
});

// CREATE new case
app.post('/api/cases', async (req, res) => {
  try {
    const { case_number, title, description, status, priority, lead_investigator, location, date_reported } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO cases (case_number, title, description, status, priority, lead_investigator, location, date_reported) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [case_number, title, description, status, priority, lead_investigator, location, date_reported]
    );
    
    res.status(201).json({ id: result.insertId, message: 'Case created successfully' });
  } catch (error) {
    console.error('Error creating case:', error);
    res.status(500).json({ error: error.message });
  }
});

// UPDATE case
app.put('/api/cases/:id', async (req, res) => {
  try {
    const { title, description, status, priority, lead_investigator, location } = req.body;
    
    await db.query(
      'UPDATE cases SET title = ?, description = ?, status = ?, priority = ?, lead_investigator = ?, location = ? WHERE id = ?',
      [title, description, status, priority, lead_investigator, location, req.params.id]
    );
    
    res.json({ message: 'Case updated successfully' });
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE case
app.delete('/api/cases/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM cases WHERE id = ?', [req.params.id]);
    res.json({ message: 'Case deleted successfully' });
  } catch (error) {
    console.error('Error deleting case:', error);
    res.status(500).json({ error: error.message });
  }
});

// CREATE evidence
app.post('/api/evidence', async (req, res) => {
  try {
    const { case_id, evidence_type, description, collected_date, collected_by, storage_location } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO evidence (case_id, evidence_type, description, collected_date, collected_by, storage_location) VALUES (?, ?, ?, ?, ?, ?)',
      [case_id, evidence_type, description, collected_date, collected_by, storage_location]
    );
    
    res.status(201).json({ id: result.insertId, message: 'Evidence added successfully' });
  } catch (error) {
    console.error('Error adding evidence:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});