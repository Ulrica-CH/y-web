import React from 'react';
import Card from './Card';
import CardHeader from './CardHeader';

interface LinkItem {
  icon: string;
  title: string;
  description: string;
  url: string;
}

interface LearningRecordProps {
  links: LinkItem[];
}

const LearningRecord: React.FC<LearningRecordProps> = ({ links }) => {
  return (
    <Card>
      <CardHeader icon="fas fa-graduation-cap" title="学习记录" />
      <div className="text-gray-600 text-sm leading-relaxed">
        <p className="mb-3">
          系统性的前端技术学习笔记，涵盖JavaScript核心、Vue3框架、构建工具、数据结构算法等学习路径。
        </p>
        <p className="mb-4">点击下方链接，可查看我的学习笔记和项目源码。</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200 transition-all duration-300 hover:bg-white hover:translate-x-1 hover:shadow-md hover:border-indigo-500 group"
            >
              <div className="mr-3 h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm">
                <i className={link.icon}></i>
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm text-gray-800 mb-1">{link.title}</div>
                <div className="text-xs text-gray-600">{link.description}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default LearningRecord; 