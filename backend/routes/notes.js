const express = require('express');
const router = express.Router();
const db = require('../db');

// GET semua catatan
router.get('/', (req, res) => {
    db.query('SELECT * FROM notes', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// POST tambah catatan
router.post('/', (req, res) => {
    const { judul, isi } = req.body;
    db.query(
        'INSERT INTO notes (judul, isi) VALUES (?, ?)',
        [judul, isi],
        (err, result) => {
            if (err) throw err;
            res.json({ message: 'Note added' });
        }
    );
});

// PUT edit catatan
router.put('/:id', (req, res) => {
    const { judul, isi } = req.body;
    const { id } = req.params;

    db.query(
        'UPDATE notes SET judul=?, isi=? WHERE id=?',
        [judul, isi, id],
        (err, result) => {
            if (err) throw err;
            res.json({ message: 'Note updated' });
        }
    );
});

// DELETE hapus catatan
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM notes WHERE id=?', [req.params.id], (err) => {
        if (err) throw err;
        res.json({ message: 'Note deleted' });
    });
});

module.exports = router;