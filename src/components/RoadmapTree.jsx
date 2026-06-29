import React, { useState } from 'react';
import roadmapData from '../data/roadmap.json';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RoadmapTree = () => {
  const [expandedId, setExpandedId] = useState(roadmapData.technologies[0]?.id || null);
  const navigate = useNavigate();

  const handleToggle = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleTopicClick = (techId, topicId) => {
    navigate(`/topic/${techId}/${topicId}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-medium mb-6 text-gray-800">Learning Roadmap</h2>
      <div className="space-y-4">
        {roadmapData.technologies.map((tech) => (
          <div key={tech.id} className="border border-gray-100 rounded-lg overflow-hidden">
            <button
              onClick={() => handleToggle(tech.id)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors focus:outline-none"
            >
              <div className="flex items-center space-x-3">
                {expandedId === tech.id ? (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                )}
                <span className="font-medium text-gray-700">{tech.title}</span>