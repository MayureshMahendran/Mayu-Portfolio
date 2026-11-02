import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';
import projects from '../data/projects';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';

const categories = ['All', 'Web Applications', 'Business Systems'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-20 bg-[#060a16] border-t border-[#121929]">
      <SectionTitle title="Portfolio" />

      <div className="container">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium font-['Roboto'] uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#fec544] text-[#070d1b] font-semibold shadow-[0_4px_15px_rgba(254,197,68,0.35)]'
                    : 'bg-[#101624] text-[#a9adb8] border border-[#1a2337] hover:border-[#fec544]/50 hover:text-[#fdfeff]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal (Matches Davis Modal Style) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative bg-[#101624] border border-[#1e2a42] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#182338]">
              <div>
                <span className="text-xs uppercase font-mono tracking-wider text-[#fec544] font-semibold">
                  {selectedProject.category}
                </span>
                <h3 className="text-xl font-bold text-[#fdfeff] m-0 mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-[#070d1b] border border-[#1e2a42] text-[#fdfeff] flex items-center justify-center hover:bg-[#fec544] hover:text-[#070d1b] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative aspect-video bg-[#070d1b] overflow-hidden">
              <img
                src={selectedProject.imgLink}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Meta information row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-[#070d1b] border border-[#161e30] text-xs">
                {selectedProject.client && (
                  <div>
                    <span className="text-[#7c8394] block font-mono">Client:</span>
                    <span className="font-semibold text-[#fdfeff]">{selectedProject.client}</span>
                  </div>
                )}
                {selectedProject.year && (
                  <div>
                    <span className="text-[#7c8394] block font-mono">Timeline:</span>
                    <span className="font-semibold text-[#fdfeff]">{selectedProject.year}</span>
                  </div>
                )}
                {selectedProject.category && (
                  <div>
                    <span className="text-[#7c8394] block font-mono">Domain:</span>
                    <span className="font-semibold text-[#fec544]">{selectedProject.category}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <h4 className="text-sm font-semibold text-[#fdfeff] mb-2 uppercase tracking-wider font-mono">
                Project Overview
              </h4>
              <p className="text-sm text-[#a9adb8] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <h4 className="text-sm font-semibold text-[#fdfeff] mb-2 uppercase tracking-wider font-mono">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-full bg-[#070d1b] border border-[#1e2a42] text-[#e2e8f0] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#182338]">
                {selectedProject.liveDemoUrl ? (
                  <Button
                    variant="primary"
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    icon={ExternalLink}
                  >
                    Live Preview
                  </Button>
                ) : (
                  <span className="text-xs text-[#7e8596] italic">
                    Enterprise / private client solution (Internal network)
                  </span>
                )}

                {selectedProject.githubUrl && (
                  <Button
                    variant="outline"
                    href={selectedProject.githubUrl}
                    target="_blank"
                    icon={Github}
                  >
                    GitHub Source
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
