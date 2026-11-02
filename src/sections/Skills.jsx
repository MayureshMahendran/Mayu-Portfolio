import React from 'react';
import skillsData from '../data/skills';
import SectionTitle from '../components/SectionTitle';
import SkillItem from '../components/SkillItem';

const Skills = () => {
  return (
    <section id="skills" className="relative py-20 bg-[#060a16] border-t border-[#121929]">
      <SectionTitle title="Skills" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading, Description & Category Badges */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#fdfeff] mb-4 leading-tight">
              {skillsData.title}
            </h2>

            <p className="text-sm sm:text-base text-[#a9adb8] leading-relaxed mb-8">
              {skillsData.description}
            </p>

            {/* Categorized Skills Showcase */}
            <div className="space-y-4">
              {skillsData.categories.map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-[#101624] border border-[#161e30] rounded-xl p-4 transition-all hover:border-[#fec544]/30"
                >
                  <h4 className="text-xs uppercase font-mono tracking-widest text-[#fec544] font-semibold mb-2">
                    {cat.name}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item, itemIdx) => (
                      <span
                        key={itemIdx}
                        className="text-xs px-2.5 py-1 rounded bg-[#070d1b] border border-[#1c263d] text-[#e2e8f0] font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Progress Bars */}
          <div className="lg:col-span-6 bg-[#101624] border border-[#161e30] rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg font-bold text-[#fdfeff] mb-6 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fec544]" />
              Core Technical Proficiencies
            </h3>

            <div className="space-y-6">
              {skillsData.skills.map((skill, index) => (
                <SkillItem
                  key={index}
                  title={skill.title}
                  progress={skill.progress}
                />
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-[#161e30] flex items-center justify-between text-xs text-[#8c92a2]">
              <span>Verified through real-world commercial & freelance projects</span>
              <span className="text-[#fec544] font-mono">100% Practical</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
