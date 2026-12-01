import React, { useState } from 'react';
import './QuestionAnswerAgent.css';

const QuestionAnswerAgent = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    setQuestion(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setError('Please enter a question.');
      setAnswer('');
      return;
    }

    setLoading(true);
    setError(null);
    setAnswer('');

    try {
      const response = await fetch('/api/question-answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ question })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const backendError = data.error || response.statusText;
        throw new Error(`Server error: ${backendError}`);
      }

      const data = await response.json();
      setAnswer(data.answer || 'No answer available.');
    } catch (err) {
      setError('Failed to get answer. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="qa-agent-container">
      <h2 className="qa-agent-title">Question Answering Agent</h2>
      <form onSubmit={handleSubmit} className="qa-agent-form">
        <input
          type="text"
          placeholder="Enter your question here..."
          value={question}
          onChange={handleInputChange}
          className="qa-agent-input"
          disabled={loading}
          aria-label="Question input"
        />
        <button type="submit" className="qa-agent-submit" disabled={loading}>
          {loading ? 'Fetching...' : 'Ask'}
        </button>
      </form>
      {error && <p className="qa-agent-error" role="alert">{error}</p>}
      {answer && !error && <p className="qa-agent-answer">{answer}</p>}
    </div>
  );
};

export default QuestionAnswerAgent;
