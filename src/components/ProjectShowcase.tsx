import React from 'react';
import Card from './Card';
import CardHeader from './CardHeader';
import ProjectCard from './ProjectCard';

interface Project {
  icon: string;
  title: string;
  techStack: string[];
  features: string[];
  responsibilities: string[];
  description: string;
  demoUrl?: string;
  githubUrl?: string;
}

interface ProjectShowcaseProps {
  projects: Project[];
}

const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projects }) => {
  return (
    <Card>
      <CardHeader icon="fas fa-rocket" title="项目展示" />
      <div className="space-y-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </Card>
  );
};

export default ProjectShowcase; 