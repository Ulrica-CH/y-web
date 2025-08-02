import React from 'react';
import Card from './Card';
import CardHeader from './CardHeader';

interface ContactItem {
  icon: string;
  text: string;
  link?: string;
  color: string;
}

interface ContactCardProps {
  contacts: ContactItem[];
}

const ContactCard: React.FC<ContactCardProps> = ({ contacts }) => {
  return (
    <Card>
      <CardHeader icon="fas fa-envelope" title="联系方式" />
      <div className="text-gray-600 text-sm leading-relaxed">
        <p className="mb-4">欢迎交流技术，分享经验，共同进步。</p>
        <div className="space-y-2">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200 transition-all duration-300 hover:bg-white hover:translate-x-1 hover:shadow-md hover:border-indigo-500 cursor-pointer group"
            >
              <i 
                className={`${contact.icon} mr-3 text-lg w-5 text-center ${contact.color}`}
              ></i>
              <span className="font-medium text-sm text-gray-800">
                {contact.link ? (
                  <a 
                    href={contact.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-indigo-600 transition-colors"
                  >
                    {contact.text}
                  </a>
                ) : (
                  contact.text
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default ContactCard; 