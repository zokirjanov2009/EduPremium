const db = require('../utils/db');

const createPrice = async (req, res) => {
  try {
    const { course_id, amount, currency } = req.body;
    const { rows } = await db.query('UPDATE courses SET price = $1, currency = $2 WHERE id = $3 RETURNING *', [amount, currency || 'USD', course_id]);
    res.status(200).json({ course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPrices = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT id, title, price, currency FROM courses ORDER BY created_at DESC');
    res.json({ prices: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createPrice, getPrices };
