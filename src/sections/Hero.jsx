import React, { useEffect, useState } from 'react';
import { Download, ArrowDown } from 'lucide-react';
import profile from '../data/profile';
import socialLinks from '../data/socialLinks';
import SocialLinks from '../components/SocialLinks';
import Button from '../components/Button';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('portfolio');
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 lg:py-0 overflow-hidden bg-[#070d1b]"
      style={{
        backgroundImage: `linear-gradient(rgba(7, 13, 27, 0.88), rgba(7, 13, 27, 0.94)), url(${profile.heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle ambient light gradient matching Davis */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#fec544]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Subtitle Greeting */}
            <h3 className="text-xl md:text-2xl font-normal text-[#fdfeff] mb-2 tracking-wide font-['Roboto']">
              {profile.subTitle}
            </h3>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#fdfeff] tracking-tight leading-[1.1] mb-3">
              {profile.name}
            </h1>

            {/* Title / Designation */}
            <h2 className="text-xl sm:text-2xl font-semibold text-[#fec544] mb-4">
              {profile.title}
            </h2>

            {/* Headline */}
            <p className="text-base sm:text-lg font-medium text-[#e2e8f0] mb-3 italic">
              "{profile.headline}"
            </p>

            {/* Short Bio */}
            <p className="text-sm sm:text-base text-[#a9adb8] max-w-xl leading-relaxed mb-8">
              {profile.description}
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Button
                variant="primary"
                onClick={scrollToProjects}
              >
                View Projects
              </Button>

              <Button
                variant="outline"
                href={profile.resumeUrl}
                download={true}
                icon={Download}
              >
                Download CV
              </Button>
            </div>

            {/* Social Links on mobile/tablet */}
            <div className="flex items-center gap-4 lg:hidden pt-2 border-t border-[#1a2337]">
              <span className="text-xs uppercase font-mono tracking-wider text-[#7e8596]">
                Connect:
              </span>
              <SocialLinks links={socialLinks} />
            </div>
          </div>

          {/* Right Column: Hero Image with Floating Social Links */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-sm sm:max-w-md lg:max-w-none transition-transform duration-300 ease-out"
              style={{
                transform: `translateY(${Math.min(scrollY * 0.05, 30)}px)`,
              }}
            >
              {/* Outer decorative glowing border */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#1c263d] bg-[#101624] shadow-[0_20px_50px_rgba(0,0,0,0.7)] group">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-top filter contrast-[1.05] transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d1b] via-transparent to-transparent opacity-60" />

                {/* Experience quick badge */}
                <div className="absolute top-4 left-4 bg-[#070d1b]/85 backdrop-blur-md border border-[#fec544]/30 px-3.5 py-1.5 rounded-full flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#fec544] animate-pulse" />
                  <span className="text-xs font-semibold text-[#fdfeff]">
                    Full-Stack Developer
                  </span>
                </div>
              </div>

              {/* Floating Social Icons Bar on Desktop (Matches Davis style) */}
              <div className="hidden lg:flex absolute -bottom-5 right-6 bg-[#070d1b]/95 backdrop-blur-md border border-[#1e2a42] p-2.5 rounded-2xl shadow-xl items-center gap-3">
                <SocialLinks links={socialLinks} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Down arrow scroll indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('about');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 text-[#a9adb8] hover:text-[#fec544] transition-colors flex-col items-center gap-1 group text-decoration-none"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#fec544]" />
      </a>
    </section>
  );
};

export default Hero;
