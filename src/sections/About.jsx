import React from 'react';
import { Download } from 'lucide-react';
import profile from '../data/profile';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const About = () => {
  return (
    <section id="about" className="relative py-20 bg-[#070d1b]">
      <SectionTitle title="About Me" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Image with Davis frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Offset decorative frame */}
              <div className="absolute -inset-2 border-2 border-[#fec544]/20 rounded-2xl transform -rotate-1 pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden border border-[#1a2337] bg-[#101624] shadow-2xl">
                <img
                  src={profile.aboutImage}
                  alt={profile.name}
                  className="w-full h-[420px] sm:h-[460px] object-cover object-center filter contrast-[1.03] hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d1b]/70 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Right Column: Information & Details Grid */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#fdfeff] mb-2">
              Hi There! I'm <span className="text-[#fec544]">{profile.name}</span>
            </h2>

            <h4 className="text-base sm:text-lg font-semibold text-[#fec544] mb-4 uppercase tracking-wider font-mono">
              {profile.title}
            </h4>

            <p className="text-sm sm:text-base text-[#a9adb8] leading-relaxed mb-6">
              {profile.aboutBio}
            </p>

            {/* Key-Value Details Grid (Iconic Davis element) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 py-5 my-6 border-t border-b border-[#161e30]">
              {profile.details.map((detail, index) => (
                <div key={index} className="flex items-center text-sm">
                  <span className="font-semibold text-[#fdfeff] w-24 shrink-0">
                    {detail.title}
                  </span>
                  <span className="text-[#fec544] mr-2">:</span>
                  <span className="text-[#a9adb8] truncate">{detail.info}</span>
                </div>
              ))}
            </div>

            {/* Action button */}
            <div className="pt-2">
              <Button
                variant="primary"
                href={profile.resumeUrl}
                download={true}
                icon={Download}
              >
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
