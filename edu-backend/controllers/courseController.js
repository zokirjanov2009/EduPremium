const db = require("../utils/db");
const slugify = require("../utils/slugify");

const createCourse = async (req, res) => {
  try {
    const { title, description, mentor_id, price, currency } = req.body;
    const slug = slugify(title);
    const { rows } = await db.query(
      "INSERT INTO courses(title,slug,description,mentor_id,price,currency,published) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *",
      [
        title,
        slug,
        description,
        mentor_id || null,
        price || 0,
        currency || "USD",
        false,
      ]
    );
    res.status(201).json({ course: rows[0] });
  } catch (err) {
    if (err.code === "23505")
      return res.status(400).json({ message: "Course slug conflict" });
    res.status(500).json({ error: err.message });
  }
};
const listCourses = async (req, res) => {
  try {
    const { rows } = await db.query(
      "SELECT * FROM courses ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching courses:", err.message);
    res.status(500).json({ error: err.message });
  }
};

const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query(
      "SELECT c.*, m.expertise, u.name as mentor_name FROM courses c LEFT JOIN mentors m ON c.mentor_id = m.id LEFT JOIN users u ON m.user_id = u.id WHERE c.id = $1",
      [id]
    );
    if (!rows[0]) return res.status(404).json({ message: "Course not found" });
    res.json({ course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const publishCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query(
      "UPDATE courses SET published = true WHERE id = $1 RETURNING *",
      [id]
    );
    res.json({ course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createCourse, listCourses, getCourse, publishCourse };
