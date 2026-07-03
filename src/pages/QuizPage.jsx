import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { loadTopicData, shuffleArray, getQuestionStatus } from '../utils/quizUtils';
import { AlertCircle } from 'lucide-react';

const QuizPage = () => {
  const { technology, topic } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const requestedSize = location.state?.quizSize || 10;
  
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [visitedQuestions, setVisitedQuestions] = useState(new Set([0]));
  const [loading, setLoading] = useState(true);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [topicTitle, setTopicTitle] = useState('');

  useEffect(() => {
    const initQuiz = async () => {
      setLoading(true);
      const data = await loadTopicData(technology, topic);
      if (data && data.questions) {
        setTopicTitle(data.title);
        // Shuffle and select N questions
        const shuffled = shuffleArray(data.questions);
        const selected = shuffled.slice(0, Math.min(requestedSize, shuffled.length));
        setQuestions(selected);
      }
      setLoading(false);
    };
    initQuiz();
  }, [technology, topic, requestedSize]);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setVisitedQuestions(prev => new Set(prev).add(nextIndex));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      setVisitedQuestions(prev => new Set(prev).add(prevIndex));
    }
  };

  const jumpToQuestion = (index) => {
    setCurrentIndex(index);
    setVisitedQuestions(prev => new Set(prev).add(index));
  };

  const handleAnswerSelect = (optionIndex) => {
    const currentQ = questions[currentIndex];
    setUserAnswers({
      ...userAnswers,
      [currentQ.id]: optionIndex
    });
  };

  const attemptSubmit = () => {
    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < questions.length) {
      setShowSubmitConfirm(true);
    } else {
      finalizeSubmit();
    }
  };

  const finalizeSubmit = () => {
    navigate('/result', {
      state: {
        questions,
        userAnswers,
        technology,
        topic,
        topicTitle
      }
    });
  };

  if (loading) {
    return <div className="text-center py-20 text-gray-400 animate-pulse">Preparing your session...</div>;
  }

  if (questions.length === 0) {
    return <div className="text-center py-20 text-red-500">No questions found for this topic.</div>;
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Main Content Area */}
      <div className="flex-1 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex justify-between items-center">
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{technology} / {topic}</div>
            <h2 className="text-lg font-medium text-gray-800">{topicTitle}</h2>
          </div>
          <div className="text-lg font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-lg">
            Question {currentIndex + 1} / {questions.length}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 min-h-[300px]">
          <h3 className="text-xl font-medium text-gray-900 mb-8 leading-relaxed">
            {currentQ.question}
          </h3>
          
          <div className="space-y-3">
            {currentQ.options.map((option, optIdx) => (
              <label 
                key={optIdx} 
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  userAnswers[currentQ.id] === optIdx
                    ? 'border-blue-500 bg-blue-50 text-blue-800 font-medium'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQ.id}`}
                  checked={userAnswers[currentQ.id] === optIdx}
                  onChange={() => handleAnswerSelect(optIdx)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 mr-4"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-6 py-2.5 rounded-lg text-gray-600 font-medium hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          
          {currentIndex === questions.length - 1 ? (
            <button
              onClick={attemptSubmit}
              className="px-8 py-2.5 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition-colors shadow-sm"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* Palette Sidebar */}
      <div className="md:w-64 space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Question Palette</h3>
          
          <div className="grid grid-cols-5 gap-2 mb-6">
            {questions.map((q, idx) => {
              const status = getQuestionStatus(q.id, visitedQuestions, userAnswers);
              let colorClass = 'bg-gray-100 text-gray-500 border-transparent'; // not-visited
              if (status === 'answered') {
                colorClass = 'bg-green-100 text-green-700 border-green-200';
              } else if (status === 'visited') {
                colorClass = 'bg-blue-100 text-blue-700 border-blue-200';
              }
              
              const isCurrent = idx === currentIndex;
              
              return (
                <button
                  key={q.id}
                  onClick={() => jumpToQuestion(idx)}
                  className={`w-10 h-10 flex items-center justify-center rounded-md font-medium text-sm border transition-all ${colorClass} ${
                    isCurrent ? 'ring-2 ring-blue-500 ring-offset-1 scale-110 shadow-sm' : 'hover:opacity-80'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-gray-200 mr-2"></div> Not Visited</div>
            <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-blue-200 mr-2"></div> Visited</div>
            <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-300 mr-2"></div> Answered</div>
          </div>
        </div>
        
        {/* Mobile Submit Button (Optional layout shift) */}
        <div className="md:hidden">
          <button
            onClick={attemptSubmit}
            className="w-full px-8 py-3 rounded-xl bg-gray-800 text-white font-semibold hover:bg-gray-900 transition-colors shadow-sm"
          >
            Submit Answers
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center mb-4 text-amber-500">
              <AlertCircle className="w-8 h-8 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900">Unanswered Questions</h3>
            </div>
            <p className="text-gray-600 mb-6">
              You still have {questions.length - Object.keys(userAnswers).length} unanswered question(s). Do you still want to submit?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={finalizeSubmit}
                className="px-5 py-2.5 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition-colors"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
