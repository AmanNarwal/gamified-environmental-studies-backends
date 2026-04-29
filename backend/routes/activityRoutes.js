const express = require('express');
const { submitScore, getMyScores, getAllStudentProgress } = require('../controllers/activityController.js');
const { verifyToken } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.post('/submit', verifyToken, submitScore);
router.get('/my-scores', verifyToken, getMyScores);
router.get('/teacher/students', verifyToken, getAllStudentProgress);

module.exports = router;
