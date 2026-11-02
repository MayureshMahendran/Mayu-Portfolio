import React from 'react';

const ExperienceItem = ({
  title,
  duration,
  subTitle,
  text,
  highlights = [],
  technologies = [],
}) => {
  return (
    <div className="relative pl-8 pb-10 last:pb-2 group">
      {/* Timeline vertical line */}
      <div className="absolute left-[7px] top-3 bottom-0 w-[2px] bg-[#1a2337] group-last:hidden" />

      {/* Timeline circular node dot */}
      <div className="absolute left-0 top-[6px] w-4 h-4 rounded-full border-2 border-[#fec544] bg-[#070d1b] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#fec544] shadow-[0_0_10px_rgba(254,197,68,0.4)]" />

      {/* Card Content */}
      <div className="bg-[#101624] border border-[#172136] rounded-xl p-6 transition-all duration-300 hover:border-[#fec544]/40 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold text-[#fdfeff] m-0">
            {title}
          </h3>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fec544] bg-[#fec544]/10 border border-[#fec544]/30 rounded-full font-mono">
            {duration}
          </span>
        </div>

        <h4 className="text-sm font-medium text-[#fec544]/90 mb-3 tracking-wide">
          {subTitle}
        </h4>

        {text && (
          <p className="text-sm text-[#a9adb8] leading-relaxed mb-4">
            {text}
          </p>
        )}

        {highlights && highlights.length > 0 && (
          <ul className="space-y-2 mb-4 text-sm text-[#8c92a2]">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#fec544] text-xs mt-1 shrink-0">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1a2337]">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070d1b] text-[#9ca3af] border border-[#1a2337]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceItem;
