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