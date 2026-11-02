import React from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { Github } from './Icons';

const ProjectCard = ({ project, onSelect }) => {
  const {
    title,
    category,
    year,
    description,
    imgLink,
    technologies,
    githubUrl,
    liveDemoUrl,
  } = project;

  return (
    <div className="bg-[#101624] border border-[#172136] rounded-xl overflow-hidden group transition-all duration-300 hover:border-[#fec544]/50 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex flex-col h-full">
      {/* Image Container with Davis Zoom Effect */}
      <div
        className="relative overflow-hidden aspect-video cursor-pointer bg-[#0c1220]"
        onClick={() => onSelect(project)}
      >
        <img
          src={imgLink}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Hover overlay with Davis style */}
        <div className="absolute inset-0 bg-[#070d1b]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-12 h-12 rounded-full bg-[#fec544] text-[#070d1b] flex items-center justify-center mb-3 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 shadow-[0_4px_15px_rgba(254,197,68,0.4)]">
            <Eye className="w-6 h-6" />
          </div>
          <span className="text-xs uppercase tracking-wider text-[#fec544] font-semibold mb-1">
            {category}
          </span>
          <h4 className="text-base font-bold text-[#fdfeff] mb-2">{title}</h4>
          <span className="text-xs text-[#a9adb8] underline">Click to view details</span>
        </div>

        {/* Year tag badge */}
        <div className="absolute top-3 right-3 bg-[#070d1b]/80 backdrop-blur-sm border border-[#1c263d] text-[#fec544] text-xs font-mono font-medium px-2.5 py-1 rounded-full">
          {year}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs uppercase tracking-wider text-[#fec544] font-medium">
            {category}
          </span>
        </div>

        <h3
          className="text-lg font-bold text-[#fdfeff] mb-2 cursor-pointer hover:text-[#fec544] transition-colors"
          onClick={() => onSelect(project)}
        >
          {title}
        </h3>

        <p className="text-sm text-[#8c92a2] line-clamp-3 mb-4 flex-grow leading-relaxed">
          {description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070d1b] text-[#9ca3af] border border-[#1c263d]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Card Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#172136] text-sm">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-xs font-semibold text-[#fec544] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Project Details →
          </button>

          <div className="flex items-center gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repo for ${title}`}
                className="w-8 h-8 rounded-full bg-[#070d1b] border border-[#1c263d] text-[#fdfeff] flex items-center justify-center hover:bg-[#fec544] hover:text-[#070d1b] hover:border-[#fec544] transition-all"
                title="View Code on GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {liveDemoUrl && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${title}`}
                className="w-8 h-8 rounded-full bg-[#070d1b] border border-[#1c263d] text-[#fdfeff] flex items-center justify-center hover:bg-[#fec544] hover:text-[#070d1b] hover:border-[#fec544] transition-all"
                title="View Live Website"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
