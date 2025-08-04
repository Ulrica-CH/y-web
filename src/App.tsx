import ProfileCard from "./components/ProfileCard";
import InfoCard from "./components/InfoCard";
import ContactCard from "./components/ContactCard";
import TechStack from "./components/TechStack";
import LearningRecord from "./components/LearningRecord";
import ProjectShowcase from "./components/ProjectShowcase";
import QuickNavCard from "./components/QuickNavCard";
import {
  profileData,
  contactData,
  techStackData,
  learningData,
  projectsData,
  quickNavData,
  websiteInfoContent,
  currentLearningContent,
  futureVisionContent,
} from "./data/profileData";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800 relative">
      {/* 座右铭 - 移动端隐藏 */}
      <div className="hidden lg:block fixed left-8 top-1/2 transform -translate-y-2/3 text-gray-900 text-xl font-serif italic z-10">
        <div
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            lineHeight: "2.2",
            letterSpacing: "1em",
          }}
        >
          ✨不积跬步，无以至千里
        </div>
      </div>

      {/* <div className="hidden lg:block fixed right-8 top-1/2 transform -translate-y-1/4 text-gray-900 text-xl font-serif italic z-10">
        <div
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            lineHeight: "2.2",
            letterSpacing: "1em",
          }}
        >
          水滴石穿，非一日之功🌊
        </div>
      </div> */}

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

            {/* 快速导航 */}
            <QuickNavCard items={quickNavData} />

            {/* 正在学习 */}
            <InfoCard
              icon="fas fa-graduation-cap"
              title="正在学习"
              content={currentLearningContent}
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
