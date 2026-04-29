const Score = require('../models/Score.js');
const User = require('../models/User.js');

// Student: Submit a score for an activity
const submitScore = async (req, res) => {
  try {
    const { activityName, score } = req.body;
    const userId = req.userId; // From verifyToken middleware

    let scoreEntry = await Score.findOne({ userId, activityName });
    let pointDifference = score;

    if (scoreEntry) {
      if (score > scoreEntry.score) {
        pointDifference = score - scoreEntry.score;
        scoreEntry.score = score;
        await scoreEntry.save();
      } else {
        pointDifference = 0;
      }
    } else {
      scoreEntry = await Score.create({ userId, activityName, score });
    }

    if (pointDifference > 0) {
      await User.findByIdAndUpdate(userId, { $inc: { points: pointDifference } });
    }

    const updatedUser = await User.findById(userId).select('-password');
    res.status(200).json({ message: 'Score saved successfully!', scoreEntry, user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Error saving score', error: error.message });
  }
};

// Student: Get their own scores
const getMyScores = async (req, res) => {
  try {
    const scores = await Score.find({ userId: req.userId });
    res.status(200).json(scores);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching scores', error: error.message });
  }
};

// Teacher: Get all students and their scores
const getAllStudentProgress = async (req, res) => {
  try {
    // Check if teacher
    const teacher = await User.findById(req.userId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(403).json({ message: 'Access denied: Teachers only.' });
    }

    const students = await User.find({ role: 'student' }).select('name email points');
    const studentIds = students.map(s => s._id);
    
    const scores = await Score.find({ userId: { $in: studentIds } });

    const progressData = students.map(student => {
      const studentScores = scores.filter(score => score.userId.toString() === student._id.toString());
      return {
        _id: student._id,
        name: student.name,
        email: student.email,
        totalPoints: student.points,
        completedActivities: studentScores.map(s => ({ activity: s.activityName, score: s.score, date: s.updatedAt })),
      };
    });

    res.status(200).json(progressData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching student progress', error: error.message });
  }
};

module.exports = { submitScore, getMyScores, getAllStudentProgress };
