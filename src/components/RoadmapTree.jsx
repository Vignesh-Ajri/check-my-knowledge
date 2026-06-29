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
