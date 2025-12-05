import { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Games.css';
import { useNavigate } from 'react-router-dom';

const PopQuiz = ({ onBack }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [pointsEarned, setPointsEarned] = useState(0);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/questions/questions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setQuestions(res.data);
      } catch (err) {
        console.error('Failed to fetch questions', err);
      }
    };

    fetchQuestions();
  }, [token]);

  const handleAnswer = async (option) => {
    setSelectedOption(option);
    setShowFeedback(true);

    const question = questions[currentIndex];

    try {
      const res = await axios.post('http://localhost:5000/questions/answer', {
        questionId: question.id,
        selectedAnswer: option
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { correct, points } = res.data;
      setIsCorrect(correct);
      setPointsEarned(points);

      if (correct) {
  setScore(prev => prev + 1);
  setTotalPoints(prev => prev + points);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const updatedUser = {
    ...user,
    points: (user.points || 0) + points
  };
  localStorage.setItem("user", JSON.stringify(updatedUser));
}

      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedOption(null);
          setShowFeedback(false);
        } else {
          setShowResult(true);
        }
      }, 1500);
    } 
    catch (err) {
      console.error('Failed to submit answer', err);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setTotalPoints(0);
    setShowResult(false);
    setSelectedOption(null);
    setShowFeedback(false);
  };

  if (questions.length === 0) return <div className="quiz-container">Loading questions...</div>;

  if (showResult) {
    return (
      <div className="quiz-result">
        <h2>Quiz Completed!</h2>
        <p className="score-display">Your score: {score}/{questions.length}</p>
        <p className="score-display">Total Points: {totalPoints}</p>
        <div className="action-buttons">
          <button className="restart-btn" onClick={resetQuiz}>Try Again</button>
          <button className="back-btn" onClick={onBack}>← Back to Games</button>
          <button className="back-btn" onClick={() => navigate("/") }>← Back Home</button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="quiz-container">
      <div className="game-header">
        <h2 className="game-title">Egyptian Pop Quiz</h2>
        <button className="back-btn" onClick={onBack}>← Back</button>
      </div>

      <div className="question-progress">Question {currentIndex + 1} of {questions.length}</div>

      <h3 className="question-text">{currentQuestion.questionText}</h3>

      <div className="options-grid">
        {currentQuestion.choices.map((option, index) => {
          let btnClass = 'option-btn';
          if (showFeedback) {
            if (option === selectedOption) {
              btnClass += isCorrect ? ' correct' : ' incorrect';
            }
          }
          return (
            <button
              key={index}
              className={btnClass}
              onClick={() => !showFeedback && handleAnswer(option)}
              disabled={showFeedback}
            >
              {option}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div className="fact-feedback">
          <p>{isCorrect ? `✅ Correct! You earned ${pointsEarned} points.` : '❌ Wrong answer.'}</p>
        </div>
      )}
    </div>
  );
};

export default PopQuiz;
