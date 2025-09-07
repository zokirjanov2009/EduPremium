const db = require('../utils/db');

const createMentor = async (req, res) => {
  try {
    const { user_id, bio, expertise } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : null;
    const { rows } = await db.query(
      'INSERT INTO mentors(user_id, bio, expertise, avatar) VALUES($1,$2,$3,$4) RETURNING *',
      [user_id, bio, expertise, avatar]
    );
    res.status(201).json({ mentor: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const listMentors = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT m.*, u.name as name, u.email as email FROM mentors m LEFT JOIN users u ON m.user_id = u.id ORDER BY m.created_at DESC');
    res.json({ mentors: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getMentor = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT m.*, u.name as name, u.email as email FROM mentors m LEFT JOIN users u ON m.user_id = u.id WHERE m.id = $1', [id]);
    if (!rows[0]) return res.status(404).json({ message: 'Mentor not found' });
    res.json({ mentor: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createMentor, listMentors, getMentor };
