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
