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