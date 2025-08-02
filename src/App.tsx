
import ProfileCard from './components/ProfileCard';
import InfoCard from './components/InfoCard';
import ContactCard from './components/ContactCard';
import TechStack from './components/TechStack';
import LearningRecord from './components/LearningRecord';
import ProjectShowcase from './components/ProjectShowcase';
import {
  profileData,
  contactData,
  techStackData,
  learningData,
  projectsData,
  websiteInfoContent,
  futureVisionContent
} from './data/profileData';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto p-5 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
          {/* 左侧固定区域 */}
          <aside className="lg:sticky lg:top-6 h-fit space-y-6">
            {/* 个人介绍 */}
            <ProfileCard
              name={profileData.name}
              title={profileData.title}
              description={profileData.description}
              avatarUrl={profileData.avatarUrl}
            />

            {/* 网站介绍 */}
            <InfoCard
              icon="fas fa-globe"
              title="网站介绍"
              content={websiteInfoContent}
            />

            {/* 未来展望 */}
            <InfoCard
              icon="fas fa-rocket"
              title="未来展望"
              content={futureVisionContent}
            />

            {/* 联系方式 */}
            <ContactCard contacts={contactData} />
          </aside>

          {/* 右侧滚动区域 */}
          <main className="space-y-6">
            {/* 技术栈 */}
            <TechStack
              techs={techStackData.techs}
              coreSkills={techStackData.coreSkills}
            />

            {/* 学习记录 */}
            <LearningRecord links={learningData} />

            {/* 项目展示 */}
            <ProjectShowcase projects={projectsData} />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
