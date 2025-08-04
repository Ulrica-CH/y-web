import React from "react";
import CardHeader from "./CardHeader";

interface QuickNavItem {
  icon: string;
  title: string;
  description: string;
  url: string;
  color: string;
  disabled?: boolean;
 
}

interface QuickNavCardProps {
  items: QuickNavItem[];
}

const QuickNavCard: React.FC<QuickNavCardProps> = ({ items }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center mb-4">
        {/* <i className="fas fa-compass text-blue-500 text-lg mr-3"></i> */}
        <CardHeader icon="fas fa-compass" title="快速导航" />
      </div>

      <div className="space-y-3">
        {items.map((item, index) =>
          item.disabled ? (
            <div className="flex items-center p-3 rounded-lg border border-gray-100 over:shadow-md hover:border-indigo-500 transition-all duration-200 group">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${item.color} bg-opacity-10`}
              >
                <i className={`${item.icon} ${item.color} text-lg`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </div>
            </div>
          ) : (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-3 rounded-lg border border-gray-100 over:shadow-md hover:border-indigo-500 transition-all duration-200 group"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${item.color} bg-opacity-10`}
              >
                <i className={`${item.icon} ${item.color} text-lg`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </div>
              <i className="fas fa-external-link-alt text-gray-400 group-hover:text-blue-500 transition-colors"></i>
            </a>
          )
        )}
      </div>
    </div>
  );
};

export default QuickNavCard;
