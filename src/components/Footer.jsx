import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import profile from '../data/profile';
import socialLinks from '../data/socialLinks';
import SocialLinks from './SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#060a15] border-t border-[#131b2c] py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#101624] border border-[#fec544] flex items-center justify-center font-bold text-sm text-[#fec544]">
              M
            </div>
            <span className="text-sm font-semibold text-[#fdfeff]">
              {profile.name}
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center">
            <SocialLinks links={socialLinks} />
          </div>

          {/* Copyright notice */}
          <div className="text-center md:text-right text-xs text-[#7d8494]">
            <p className="m-0">
              © {CURRENT_YEAR} <span className="text-[#fdfeff] font-medium">{profile.name}</span>. All rights reserved.
            </p>
      
          </div>
        </div>
      </div>

      {/* Back to top floating button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-[#fec544] text-[#070d1b] flex items-center justify-center shadow-[0_5px_20px_rgba(254,197,68,0.4)] hover:bg-[#f8be35] hover:scale-110 transition-all duration-300 z-50 focus:outline-none cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 font-bold" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
