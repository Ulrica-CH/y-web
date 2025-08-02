import React from 'react';
import Card from './Card';
import CardHeader from './CardHeader';

interface InfoCardProps {
  icon: string;
  title: string;
  content: string | { description: string; items: string[] };
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, title, content }) => {
  const renderContent = () => {
    if (typeof content === 'string') {
      return <p>{content}</p>;
    }
    
    return (
      <div>
        <p className="mb-3">{content.description}</p>
        <ul className="mt-3 pl-5 text-gray-600 text-sm space-y-2">
          {content.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader icon={icon} title={title} />
      <div className="text-gray-600 text-sm leading-relaxed">
        {renderContent()}
      </div>
    </Card>
  );
};

export default InfoCard; 