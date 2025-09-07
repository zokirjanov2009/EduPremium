const db = require('../utils/db');

const createAssignment = async (req, res) => {
  try {
    const { course_id, title, description, due_date } = req.body;
    const attachment = req.file ? `/uploads/${req.file.filename}` : null;
    const { rows } = await db.query('INSERT INTO assignments(course_id,title,description,attachment,due_date) VALUES($1,$2,$3,$4,$5) RETURNING *', [course_id, title, description, attachment, due_date || null]);
    res.status(201).json({ assignment: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const listAssignments = async (req, res) => {
  try {
    const { courseId } = req.query;
    const q = courseId ? 'WHERE course_id = $1' : '';
    const params = courseId ? [courseId] : [];
    const { rows } = await db.query(`SELECT * FROM assignments ${q} ORDER BY created_at DESC`, params);
    res.json({ assignments: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const submitAssignment = async (req, res) => {
  try {
    const { assignment_id } = req.params;
    const file_path = req.file ? `/uploads/${req.file.filename}` : null;
    const { rows } = await db.query('INSERT INTO submissions(assignment_id,user_id,file_path) VALUES($1,$2,$3) RETURNING *', [assignment_id, req.user.id, file_path]);
    res.status(201).json({ submission: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const gradeSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    const { grade, feedback } = req.body;
    const { rows } = await db.query('UPDATE submissions SET grade = $1, feedback = $2 WHERE id = $3 RETURNING *', [grade, feedback, id]);
    res.json({ submission: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createAssignment, listAssignments, submitAssignment, gradeSubmission };
