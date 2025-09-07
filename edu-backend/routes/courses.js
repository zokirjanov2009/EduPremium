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
