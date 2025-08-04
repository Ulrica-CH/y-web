import React from "react";

interface ProjectProps {
  icon: string;
  title: string;
  techStack: string[];
  features: string[];
  responsibilities: string[];
  description: string;
  demoUrl?: string;
  githubUrl?: string;
}

const ProjectCard: React.FC<ProjectProps> = ({
  icon,
  title,
  techStack,
  features,
  responsibilities,
  description,
  demoUrl,
  githubUrl,
}) => {
  return (
    <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:shadow-lg hover:border-indigo-500">
      {/* 项目头部 */}
      <div className="flex items-start mb-4 gap-3">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg flex-shrink-0">
          <i className={icon}></i>
        </div>
        <div className="flex-1 flex flex-col justify-between items-start gap-4">
          <h3 className="text-lg font-semibold text-gray-800 leading-tight">
            {title}
          </h3>
          <div className="flex gap-2 flex-shrink-0">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1 bg-white rounded-md text-xs font-medium text-gray-600 border border-gray-200 transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:-translate-y-0.5 hover:shadow-md"
              >
                <i className="fas fa-external-link-alt"></i>
                在线演示
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1 bg-white rounded-md text-xs font-medium text-gray-600 border border-gray-200 transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white hover:-translate-y-0.5 hover:shadow-md"
              >
                <i className="fab fa-github"></i>
                源码
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 项目内容 */}
      <div className="space-y-4">
        {/* 技术栈 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></span>
            技术栈
          </h4>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-white rounded-md text-xs font-bold text-indigo-600 border border-gray-200 transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:-translate-y-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 功能特性 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></span>
            功能特性
          </h4>
          <ul className="space-y-1">
            {features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 pl-4 relative">
                <span className="absolute left-0 top-0 text-indigo-500 font-bold">
                  •
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* 个人负责 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></span>
            个人负责
          </h4>
          <ul className="space-y-1">
            {responsibilities.map((responsibility, index) => (
              <li key={index} className="text-sm text-gray-600 pl-4 relative">
                <span className="absolute left-0 top-0 text-indigo-500 font-bold">
                  •
                </span>
                {responsibility}
              </li>
            ))}
          </ul>
        </div>

        {/* 项目描述 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <span className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></span>
            项目描述
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
