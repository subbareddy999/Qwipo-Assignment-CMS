const express = require('express');
const router = express.Router();
const db = require('../database.js');

router.get('/', (req, res) => {
  const { search, page = 1, limit = 10, sortBy = 'id', order = 'ASC' } = req.query;

  let sql = `SELECT * FROM customers`;
  let countSql = `SELECT COUNT(id) as count FROM customers`;
  const params = [];

  if (search) {
    const searchTerm = `%${search}%`;
    sql += ` WHERE first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?`;
    countSql += ` WHERE first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  const validSortColumns = ['id', 'first_name', 'last_name'];
  const validOrder = ['ASC', 'DESC'];
  if (validSortColumns.includes(sortBy) && validOrder.includes(order.toUpperCase())) {
    sql += ` ORDER BY ${sortBy} ${order.toUpperCase()}`;
  }

  const offset = (page - 1) * limit;
  sql += ` LIMIT ? OFFSET ?`;

  db.get(countSql, params, (err, countRow) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const totalRecords = countRow.count;
    const totalPages = Math.ceil(totalRecords / limit);

    params.push(limit, offset);

    db.all(sql, params, (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        message: "Success",
        data: rows,
        meta: {
          totalRecords,
          totalPages,
          currentPage: parseInt(page),
          limit: parseInt(limit)
        }
      });
    });
  });
});

router.post('/', (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  if (!first_name || !last_name || !phone_number) {
    res.status(400).json({ error: "Missing required fields: first_name, last_name, phone_number" });
    return;
  }
  const sql = `INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)`;
  const params = [first_name, last_name, phone_number];
  db.run(sql, params, function(err) {
    if (err) {
      if (err.message.includes("UNIQUE constraint failed")) {
         return res.status(409).json({ error: "Phone number already exists." });
      }
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ message: "Customer created successfully", data: { id: this.lastID, ...req.body } });
  });
});

router.get('/:id', (req, res) => {
  const customerSql = "SELECT * FROM customers WHERE id = ?";
  const addressesSql = "SELECT * FROM addresses WHERE customer_id = ?";

  db.get(customerSql, [req.params.id], (err, customerRow) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!customerRow) {
      return res.status(404).json({ error: "Customer not found" });
    }

    db.all(addressesSql, [req.params.id], (err, addressRows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({
        message: "Success",
        data: {
          ...customerRow,
          addresses: addressRows || []
        }
      });
    });
  });
});

router.put('/:id', (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  const sql = `UPDATE customers SET first_name = ?, last_name = ?, phone_number = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  const params = [first_name, last_name, phone_number, req.params.id];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Customer not found" });
      return;
    }
    res.json({ message: `Customer ${req.params.id} updated successfully`, changes: this.changes });
  });
});

router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM customers WHERE id = ?';
  db.run(sql, req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Customer not found" });
      return;
    }
    res.json({ message: `Customer ${req.params.id} deleted successfully`, changes: this.changes });
  });
});

module.exports = router;
