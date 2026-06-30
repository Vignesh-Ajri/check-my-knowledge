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
              </div>
              {tech.description && (
                <span className="text-sm text-gray-400 hidden sm:block">{tech.description}</span>
              )}
            </button>
            
            {expandedId === tech.id && (
              <div className="p-4 bg-white">
                {tech.topics.length > 0 ? (
                  <ul className="space-y-2 ml-8">
                    {tech.topics.map((topic) => (
                      <li key={topic.id}>
                        <button
                          onClick={() => handleTopicClick(tech.id, topic.id)}
                          className="text-left w-full px-4 py-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors focus:outline-none"
                        >
                          {topic.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-400 italic ml-8 py-2">No topics available yet.</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapTree;
