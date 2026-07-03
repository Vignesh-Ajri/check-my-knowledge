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