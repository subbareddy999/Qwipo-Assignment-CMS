const express = require('express');
const router = express.Router();
const db = require('../database.js');

router.post('/', (req, res) => {
  const { customer_id, address_details, city, state, pin_code } = req.body;
  if (!customer_id || !address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const sql = `INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)`;
  const params = [customer_id, address_details, city, state, pin_code];
  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      message: 'Address created successfully',
      data: { id: this.lastID, ...req.body }
    });
  });
});

router.put('/:id', (req, res) => {
  const { address_details, city, state, pin_code } = req.body;
  if (!address_details || !city || !state || !pin_code) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const sql = `UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  const params = [address_details, city, state, pin_code, req.params.id];
  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Address not found' });
    }
    res.json({ message: `Address ${req.params.id} updated`, changes: this.changes });
  });
});

router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM addresses WHERE id = ?';
  db.run(sql, req.params.id, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Address not found' });
    }
    res.json({ message: `Address ${req.params.id} deleted`, changes: this.changes });
  });
});

module.exports = router;
