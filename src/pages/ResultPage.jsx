import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { calculateScore } from '../utils/quizUtils';
import { CheckCircle, XCircle, ArrowLeft, RefreshCw, Award } from 'lucide-react';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  if (!location.state) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">No results found.</p>
        <Link to="/" className="text-blue-500 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const { questions, userAnswers, technology, topic, topicTitle } = location.state;
  const { correct, wrong, total } = calculateScore(questions, userAnswers);
  const percentage = Math.round((correct / total) * 100);

  const handleRetry = () => {
    // Navigating to the same quiz page triggers a new random set
    navigate(`/quiz/${technology}/${topic}`, { 
      state: { quizSize: questions.length } // Keep the same requested size
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Score Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center space-y-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600"></div>
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{topicTitle}</h2>
        <div className="flex justify-center items-center py-4">
          <Award className={`w-16 h-16 ${percentage >= 80 ? 'text-yellow-500' : 'text-blue-500'} mr-4`} />
          <div className="text-6xl font-extrabold text-gray-900">
            {correct} <span className="text-3xl text-gray-400 font-medium">/ {total}</span>
          </div>
        </div>
        
        <div className="flex justify-center space-x-12 pt-4 border-t border-gray-50">
          <div>
            <div className="text-2xl font-bold text-gray-800">{percentage}%</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Score</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-500">{correct}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Correct</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-500">{wrong + (total - correct - wrong)}</div>
            <div className="text-xs text-gray-500 uppercase tracking-wider">Incorrect</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleRetry}
          className="flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Retry Check
        </button>
        <Link
          to="/"
          className="flex items-center justify-center px-8 py-3 bg-white text-gray-700 border border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Roadmap
        </Link>
      </div>

      {/* Review Section */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800 px-2">Detailed Review</h3>
        
        {questions.map((q, idx) => {
          const userAnswerIdx = userAnswers[q.id];
          const isCorrect = userAnswerIdx === q.answer;
          const notAnswered = userAnswerIdx === undefined;

          return (
            <div 
              key={q.id} 
              className={`bg-white rounded-xl shadow-sm border p-6 transition-colors ${
                isCorrect ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-500'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-lg font-medium text-gray-900 pr-8">
                  <span className="text-gray-400 mr-2">{idx + 1}.</span> {q.question}
                </h4>
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                )}
              </div>

              <div className="space-y-2 mb-4 pl-6">
                {q.options.map((option, optIdx) => {
                  const isUserPick = userAnswerIdx === optIdx;
                  const isActualAnswer = q.answer === optIdx;
                  
                  let optionClass = "bg-gray-50 border-gray-200 text-gray-600"; // default
                  
                  if (isActualAnswer) {
                    optionClass = "bg-green-50 border-green-200 text-green-800 font-medium";
                  } else if (isUserPick && !isCorrect) {
                    optionClass = "bg-red-50 border-red-200 text-red-800";
                  }

                  return (
                    <div 
                      key={optIdx} 
                      className={`px-4 py-3 border rounded-lg flex items-center ${optionClass}`}
                    >
                      <div className="flex-1">{option}</div>
                      {isActualAnswer && <div className="text-xs font-bold uppercase tracking-wider text-green-600 ml-2">Correct Answer</div>}
                      {isUserPick && !isCorrect && <div className="text-xs font-bold uppercase tracking-wider text-red-500 ml-2">Your Answer</div>}
                    </div>
                  );
                })}
                {notAnswered && (
                  <div className="text-sm text-amber-600 font-medium mt-2">
                    You did not answer this question.
                  </div>
                )}
              </div>

              <div className="pl-6 pt-4 border-t border-gray-50">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Explanation</div>
                <p className="text-gray-700">{q.explanation}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultPage;
