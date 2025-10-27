import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="w-16 h-16 border-4 border-gray-200 border-t-teal-700 border-solid rounded-full animate-spin"></div>
  );
};

export default LoadingSpinner;