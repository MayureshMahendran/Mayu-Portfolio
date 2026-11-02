import React from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import experienceData from '../data/experience';
import SectionTitle from '../components/SectionTitle';
import ExperienceItem from '../components/ExperienceItem';

const Experience = () => {
  return (
    <section id="resume" className="relative py-20 bg-[#070d1b]">
      <SectionTitle title="Resume" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Column 1: Education */}
          <div>
            {/* Header with icon matching Davis */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#161e30]">
              <div className="w-12 h-12 rounded-xl bg-[#101624] border border-[#fec544]/30 flex items-center justify-center text-[#fec544] shadow-[0_0_15px_rgba(254,197,68,0.15)]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#fdfeff] m-0">
                  {experienceData.educationTitle}
                </h3>
                <span className="text-xs font-mono uppercase text-[#fec544] tracking-wider">
                  Academic Background
                </span>
              </div>
            </div>

            {/* Education timeline list */}
            <div className="pt-2">
              {experienceData.education.map((item, index) => (
                <ExperienceItem
                  key={index}
                  title={item.title}
                  duration={item.duration}
                  subTitle={item.subTitle}
                  text={item.text}
                  highlights={item.highlights}
                />
              ))}
            </div>
          </div>

          {/* Column 2: Professional Experience */}
          <div>
            {/* Header with icon matching Davis */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#161e30]">
              <div className="w-12 h-12 rounded-xl bg-[#101624] border border-[#fec544]/30 flex items-center justify-center text-[#fec544] shadow-[0_0_15px_rgba(254,197,68,0.15)]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#fdfeff] m-0">
                  {experienceData.experienceTitle}
                </h3>
                <span className="text-xs font-mono uppercase text-[#fec544] tracking-wider">
                  Professional Career
                </span>
              </div>
            </div>

            {/* Experience timeline list */}
            <div className="pt-2">
              {experienceData.experience.map((item, index) => (
                <ExperienceItem
                  key={index}
                  title={item.title}
                  duration={item.duration}
                  subTitle={item.subTitle}
                  text={item.text}
                  highlights={item.highlights}
                  technologies={item.technologies}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
