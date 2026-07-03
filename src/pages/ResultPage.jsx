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