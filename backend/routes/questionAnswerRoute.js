const express = require('express');
const router = express.Router();
const questionAnswerController = require('../controllers/questionAnswerController');

// POST /api/question-answer
router.post('/', async (req, res) => {
  try {
    const { question } = req.body;

    // Input validation
    if (!question || typeof question !== 'string' || question.trim() === '') {
      return res.status(400).json({ error: 'Question must be a non-empty string.' });
    }

    // Process the question using controller
    const answer = await questionAnswerController.processQuestion(question.trim());

    res.json({ answer });
  } catch (error) {
    console.error('Error handling question:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
