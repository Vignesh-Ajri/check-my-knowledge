import React from 'react';
import RoadmapTree from '../components/RoadmapTree';

const Home = () => {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4 py-8">
        <h2 className="text-3xl font-light text-gray-600">Select a topic to test your knowledge</h2>
        <p className="text-gray-400 max-w-lg mx-auto">
          Expand the categories below and choose a specific technology topic to check your knowledge.
        </p>
      </div>
      <RoadmapTree />
    </div>
  );
};

export default Home;
