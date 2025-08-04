import React from 'react';

interface ProfileCardProps {
  name: string;
  title: string;
  description: string;
  avatarUrl?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, title, description, avatarUrl }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* 背景动画效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 animate-pulse"></div>
      
      <div className="relative z-10 text-center">
        {/* 头像 */}
        <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt="avatar" 
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <i className="fas fa-user text-2xl text-white"></i>
          )}
        </div>
        
        {/* 姓名 */}
        {/* <h1 className="mb-2 text-2xl font-bold">{name}</h1> */}
        
        {/* 职位 */}
        <p className="mb-3 text-sm text-white/90">{name} ｜ {title}</p>
        
        {/* 描述 */}
        <p className="text-sm text-white/80 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default ProfileCard; 