import React from 'react';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="spinner mb-4"></div>
      <p className="text-gray-600 text-lg">{text}</p>
    </div>
  );
};

export default Loading;