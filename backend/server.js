
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/equipment', (req, res) => {
  db.all('SELECT * FROM equipment', [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.post('/api/equipment', (req, res) => {
  const { name, type, status, last_cleaned } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });

  db.run(
    'INSERT INTO equipment (name, type, status, last_cleaned) VALUES (?, ?, ?, ?)',
    [name, type, status, last_cleaned],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

app.put('/api/equipment/:id', (req, res) => {
  const { name, type, status, last_cleaned } = req.body;

  db.run(
    'UPDATE equipment SET name=?, type=?, status=?, last_cleaned=? WHERE id=?',
    [name, type, status, last_cleaned, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

app.delete('/api/equipment/:id', (req, res) => {
  db.run('DELETE FROM equipment WHERE id=?', [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.listen(5000, () => console.log('API running on http://localhost:5000'));
