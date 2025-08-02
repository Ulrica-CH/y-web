import React from 'react';
import Card from './Card';
import CardHeader from './CardHeader';

interface TechItem {
  icon: string;
  name: string;
  color: string;
}

interface TechStackProps {
  techs: TechItem[];
  coreSkills: string[];
}

const TechStack: React.FC<TechStackProps> = ({ techs, coreSkills }) => {
  return (
    <Card>
      <CardHeader icon="fas fa-layer-group" title="技术栈" />
      <div className="text-gray-600 text-sm leading-relaxed">
        <p className="mb-3">掌握的前端技术栈和工具，持续学习和更新中。</p>
        
        {/* 技术图标网格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
          {techs.map((tech, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-3 text-center border border-gray-200 transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:shadow-md hover:border-indigo-500"
            >
              <i 
                className={`${tech.icon} text-xl mb-2 block ${tech.color}`}
              ></i>
              <div className="font-medium text-xs text-gray-800">{tech.name}</div>
            </div>
          ))}
        </div>

        {/* 核心技术能力 */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="mb-3 text-gray-800 font-semibold text-sm">核心技术能力</h4>
          <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">
            {coreSkills.map((skill, index) => (
              <li key={index} className="pl-4 relative">
                <span className="absolute left-0 top-1 text-indigo-500 font-bold">•</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default TechStack; 