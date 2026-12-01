// backend/controllers/questionAnswerController.js

/**
 * Processes the user's question and returns an appropriate answer
 * using simple rule-based logic.
 * @param {string} question - The user's question to process.
 * @returns {string} The answer generated for the question.
 */
function processQuestion(question) {
  if (!question || typeof question !== 'string') {
    return 'Please provide a valid question.';
  }

  const normalizedQuestion = question.trim().toLowerCase();
  return generateResponse(normalizedQuestion);
}

/**
 * Generates a response based on the normalized question string.
 * Currently uses simple rule-based matching.
 * @param {string} normalizedQuestion - The question in lowercase and trimmed form.
 * @returns {string} - The generated answer.
 */
function generateResponse(normalizedQuestion) {
  if (normalizedQuestion.includes('hello') || normalizedQuestion.includes('hi')) {
    return 'Hello! How can I assist you today?';
  }

  if (normalizedQuestion.includes('how are you')) {
    return "I'm just a bot, but I'm doing well! Thanks for asking.";
  }

  if (normalizedQuestion.includes('what is your name')) {
    return 'I am your friendly Question-Answering Agent.';
  }

  if (normalizedQuestion.includes('help')) {
    return 'I can answer simple questions. Try asking me something!';
  }

  // Default fallback answer
  return "I'm not sure how to answer that. Please try asking something else.";
}

/**
 * Express route handler to handle the question-answer POST request.
 * Expects req.body.question to contain the user question.
 * Sends JSON response with the 'answer' field.
 */
function handleQuestion(req, res) {
  const { question } = req.body;

  if (!question || typeof question !== 'string' || question.trim() === '') {
    return res.status(400).json({ error: 'Invalid or missing question in request body.' });
  }

  const answer = processQuestion(question);
  return res.json({ answer });
}

module.exports = {
  processQuestion,
  generateResponse,
  handleQuestion
};
