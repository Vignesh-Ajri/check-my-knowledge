import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TopicPage from './pages/TopicPage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <header className="bg-white shadow-sm py-6">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-2xl font-semibold text-gray-800 tracking-tight">
              Check My Knowledge
            </h1>
          </div>