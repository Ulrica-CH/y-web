import React from 'react';

interface CardHeaderProps {
  icon: string;
  title: string;
}

const CardHeader: React.FC<CardHeaderProps> = ({ icon, title }) => {
  return (
    <div className="flex items-center mb-3">
      <div className="mr-3 h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
        <i className={`${icon} text-lg`}></i>
      </div>
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
    </div>
  );
};

export default CardHeader; 