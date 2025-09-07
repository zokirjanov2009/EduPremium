#!/usr/bin/env bash
set -e

ROOT="edu-backend"
if [ -d "$ROOT" ]; then
  echo "Directory $ROOT already exists. Files inside may be overwritten. Continue? (y/N)"
  read ans
  if [ "$ans" != "y" ]; then
    echo "Abort."
    exit 1
  fi
else
  mkdir "$ROOT"
fi

cd "$ROOT"

# create directories
mkdir -p controllers middlewares routes utils uploads

# create files with content

cat > .env.example <<'ENV'
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/edu_db
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=7d
BCRYPT_SALT=10
UPLOAD_DIR=./uploads
ENV

cat > package.json <<'PKG'
{
  "name": "edu-backend-pg",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.0.0",
    "express": "^4.18.2",
    "express-validator": "^6.14.3",
    "jsonwebtoken": "^9.0.0",
    "multer": "^1.4.5",
    "pg": "^8.10.0",
    "slugify": "^1.6.6",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.22"
  }
}
PKG

cat > init.sql <<'SQL'
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student',
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE mentors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  bio TEXT,
  expertise TEXT,
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  mentor_id UUID REFERENCES mentors(id) ON DELETE SET NULL,
  price NUMERIC DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  attachment TEXT,
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  file_path TEXT,
  grade NUMERIC,
  feedback TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
SQL

cat > utils/db.js <<'DB'
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
DB

cat > utils/slugify.js <<'SL'
const slugify = require('slugify');
module.exports = (title) => `${slugify(title, { lower: true, strict: true })}-${Date.now().toString(36).slice(-5)}`;
SL

cat > middlewares/auth.js <<'AUTH'
const jwt = require('jsonwebtoken');
const db = require('../utils/db');
require('dotenv').config();

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await db.query('SELECT id, name, email, role, avatar FROM users WHERE id = $1', [payload.id]);
    if (!rows[0]) return res.status(401).json({ message: 'User not found' });
    req.user = rows[0];
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token', error: err.message });
  }
};
AUTH

cat > middlewares/roles.js <<'ROLES'
module.exports = function(allowed = []) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    if (allowed.includes(req.user.role)) return next();
    return res.status(403).json({ message: 'Forbidden' });
  };
};
ROLES

cat > controllers/authController.js <<'AUTHC'
const db = require('../utils/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult, body } = require('express-validator');
require('dotenv').config();

const registerValidators = [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, password, role } = req.body;
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT || 10));
    const hashed = await bcrypt.hash(password, salt);
    const { rows } = await db.query(
      'INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4) RETURNING id,name,email,role,avatar',
      [name, email, hashed, role || 'student']
    );
    const user = rows[0];
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.status(201).json({ token, user });
  } catch (err) {
    if (err.code === '23505') return res.status(400).json({ message: 'Email already exists' });
    res.status(500).json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (!rows[0]) return res.status(400).json({ message: 'Invalid credentials' });
    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { registerValidators, register, login };
AUTHC

cat > controllers/mentorController.js <<'MCTRL'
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
MCTRL

cat > controllers/courseController.js <<'CCTRL'
const db = require('../utils/db');
const slugify = require('../utils/slugify');

const createCourse = async (req, res) => {
  try {
    const { title, description, mentor_id, price, currency } = req.body;
    const slug = slugify(title);
    const { rows } = await db.query(
      'INSERT INTO courses(title,slug,description,mentor_id,price,currency,published) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [title, slug, description, mentor_id || null, price || 0, currency || 'USD', false]
    );
    res.status(201).json({ course: rows[0] });
  } catch (err) {
    if (err.code === '23505') return res.status(400).json({ message: 'Course slug conflict' });
    res.status(500).json({ error: err.message });
  }
};

const listCourses = async (req, res) => {
  try {
    const { onlyPublished } = req.query;
    const q = onlyPublished === 'true' ? 'WHERE c.published = true' : '';
    const { rows } = await db.query(
      `SELECT c.*, m.expertise, u.name as mentor_name FROM courses c LEFT JOIN mentors m ON c.mentor_id = m.id LEFT JOIN users u ON m.user_id = u.id ${q} ORDER BY c.created_at DESC`
    );
    res.json({ courses: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT c.*, m.expertise, u.name as mentor_name FROM courses c LEFT JOIN mentors m ON c.mentor_id = m.id LEFT JOIN users u ON m.user_id = u.id WHERE c.id = $1', [id]);
    if (!rows[0]) return res.status(404).json({ message: 'Course not found' });
    res.json({ course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const publishCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('UPDATE courses SET published = true WHERE id = $1 RETURNING *', [id]);
    res.json({ course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createCourse, listCourses, getCourse, publishCourse };
CCTRL

cat > controllers/priceController.js <<'PCTRL'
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
PCTRL

cat > controllers/assignmentController.js <<'ACTRL'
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
ACTRL

cat > routes/auth.js <<'RAUTH'
const express = require('express');
const router = express.Router();
const { registerValidators, register, login } = require('../controllers/authController');

router.post('/register', registerValidators, register);
router.post('/login', login);

module.exports = router;
RAUTH

cat > routes/mentors.js <<'RMENT'
const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.diskStorage({ destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || './uploads'), filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s/g,'_')) });
const upload = multer({ storage });
const { createMentor, listMentors, getMentor } = require('../controllers/mentorController');
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');

router.get('/', listMentors);
router.get('/:id', getMentor);
router.post('/', auth, roles(['admin','mentor']), upload.single('avatar'), createMentor);

module.exports = router;
RMENT

cat > routes/courses.js <<'RCOURSE'
const express = require('express');
const router = express.Router();
const { createCourse, listCourses, getCourse, publishCourse } = require('../controllers/courseController');
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');

router.get('/', listCourses);
router.get('/:id', getCourse);
router.post('/', auth, roles(['admin','mentor']), createCourse);
router.post('/:id/publish', auth, roles(['admin','mentor']), publishCourse);

module.exports = router;
RCOURSE

cat > routes/prices.js <<'RPRICE'
const express = require('express');
const router = express.Router();
const { createPrice, getPrices } = require('../controllers/priceController');
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');

router.get('/', getPrices);
router.post('/', auth, roles(['admin']), createPrice);

module.exports = router;
RPRICE

cat > routes/assignments.js <<'RASS'
const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.diskStorage({ destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || './uploads'), filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s/g,'_')) });
const upload = multer({ storage });
const { createAssignment, listAssignments, submitAssignment, gradeSubmission } = require('../controllers/assignmentController');
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');

router.get('/', listAssignments);
router.post('/', auth, roles(['admin','mentor']), upload.single('attachment'), createAssignment);
router.post('/:assignment_id/submit', auth, upload.single('file'), submitAssignment);
router.post('/submission/:id/grade', auth, roles(['admin','mentor']), gradeSubmission);

module.exports = router;
RASS

cat > routes/admin.js <<'RADMIN'
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const roles = require('../middlewares/roles');
const db = require('../utils/db');

router.get('/users', auth, roles(['admin']), async (req, res) => {
  try {
    const { rows } = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    res.json({ users: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/users/:id', auth, roles(['admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = $1', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
RADMIN

cat > server.js <<'SERVER'
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config();

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const mentorRoutes = require('./routes/mentors');
const priceRoutes = require('./routes/prices');
const assignmentRoutes = require('./routes/assignments');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/mentors', mentorRoutes);
app.use('/api/prices', priceRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on ${port}`));
SERVER

chmod +x scaffold.sh 2>/dev/null || true

echo "Scaffold finished. Run 'npm install' inside this directory to install dependencies."
echo "Then copy .env.example to .env and set DATABASE_URL and JWT_SECRET."
