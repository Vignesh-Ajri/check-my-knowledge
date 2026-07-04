import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { loadTopicData } from '../utils/quizUtils';
import { ArrowLeft, BookOpen, HelpCircle } from 'lucide-react';

const TopicPage = () => {
  const { technology, topic } = useParams();
  const navigate = useNavigate();
  const [topicData, setTopicData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quizSize, setQuizSize] = useState(10);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await loadTopicData(technology, topic);
      if (data) {
        setTopicData(data);
      } else {
        setError('Failed to load topic data. Please try again.');
      }
      setLoading(false);
    };
    fetchData();
  }, [technology, topic]);

  const handleStartQuiz = () => {
    // Pass quiz size in state
    navigate(`/quiz/${technology}/${topic}`, { state: { quizSize } });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-pulse text-gray-400">Loading topic details...</div>
      </div>
    );
  }

  if (error || !topicData) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error || 'Topic not found.'}</p>
        <Link to="/" className="text-blue-500 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const totalQuestions = topicData.questions?.length || 0;
  
  // Available sizes based on total questions (e.g. if we have less than 30, we might only show possible ones, 
  // but requirements say "10 OR 25 OR 30". We'll cap it at totalQuestions if it's smaller, 
  // or just show standard options and cap at runtime).
  const quizSizes = [10, 25, 30];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-800 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Roadmap
      </Link>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-8">
        <div>
          <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            {technology} / {topic}
          </h2>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{topicData.title}</h1>
          <p className="text-gray-600 text-lg flex items-start">
            <BookOpen className="w-5 h-5 mr-3 mt-1 text-gray-400 flex-shrink-0" />
            {topicData.description}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 flex items-center">
          <HelpCircle className="w-8 h-8 text-blue-500 mr-4" />
          <div>
            <div className="text-2xl font-bold text-gray-900">{totalQuestions}</div>
            <div className="text-sm text-gray-500 uppercase tracking-wide">Questions Available</div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Select Question Count</h3>
          <div className="flex flex-wrap gap-4">
            {quizSizes.map((size) => {
              // Option might be disabled if there aren't enough questions, but let's allow it 
              // and handle capping in the Quiz generator, or just disable it if size > totalQuestions.
              const isDisabled = size > totalQuestions && totalQuestions > 0;
              const displaySize = isDisabled ? totalQuestions : size;
              
              // We'll use a standard radio button set for simplicity
              return (
                <label 
                  key={size}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                    quizSize === size 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <input
                    type="radio"
                    name="quizSize"
                    value={size}
                    checked={quizSize === size}
                    onChange={() => !isDisabled && setQuizSize(size)}
                    disabled={isDisabled}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 mr-3"
                  />
                  <span className="font-medium">{size} Questions</span>
                </label>
              );
            })}
          </div>
          {totalQuestions < 10 && totalQuestions > 0 && (
            <p className="text-sm text-amber-600 mt-2">
              Note: Only {totalQuestions} questions available. The check will use all of them.
            </p>
          )}
        </div>

        <button
          onClick={handleStartQuiz}
          disabled={totalQuestions === 0}
          className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-sm transition-colors text-lg"
        >
          Start Check
        </button>
      </div>
    </div>
  );
};

export default TopicPage;
