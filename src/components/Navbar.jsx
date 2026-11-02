import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import profile from '../data/profile';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for navigation highlight
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    const el = document.getElementById(targetId);
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`st-site-header ${
        isScrolled ? 'st-sticky-active' : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo / Personal Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 group text-decoration-none"
            aria-label="Mayuresh Mahendran Home"
          >
            <div className="w-10 h-10 rounded-full bg-[#101624] border border-[#fec544] flex items-center justify-center font-bold text-lg text-[#fec544] shadow-[0_0_15px_rgba(254,197,68,0.25)] group-hover:scale-105 transition-transform">
              M
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#fdfeff] font-['Roboto'] group-hover:text-[#fec544] transition-colors">
                Mayuresh<span className="text-[#fec544]">.</span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#a9adb8] -mt-1">
                Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-8 m-0 p-0 list-none">
              {navItems.map((item) => {
                const sectionId = item.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`st-nav-link relative py-2 ${
                        isActive ? 'text-[#fec544] font-semibold' : 'text-[#fdfeff]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#fec544] rounded-full animate-fade-in" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Phone link on right with separator (Iconic Davis feature) */}
            <div className="flex items-center pl-6 border-l border-white/15">
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-sm text-[#fdfeff] hover:text-[#fec544] transition-colors group"
                title="Call Mayuresh"
              >
                <div className="w-8 h-8 rounded-full bg-[#101624] flex items-center justify-center border border-[#1e293b] text-[#fec544] group-hover:border-[#fec544] transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#fec544]">
                  {profile.phone}
                </span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="text-[#fec544] p-1.5 rounded-full bg-[#101624] border border-[#1e293b]"
              aria-label="Call Mayuresh"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#fdfeff] p-2 focus:outline-none focus:ring-2 focus:ring-[#fec544] rounded"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-7 h-7 text-[#fec544]" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070d1b] border-t border-b border-[#161e30] px-6 py-5 shadow-2xl transition-all">
          <ul className="flex flex-col space-y-4 m-0 p-0 list-none">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block py-2 text-base font-medium uppercase font-['Roboto'] tracking-wider ${
                      isActive ? 'text-[#fec544]' : 'text-[#fdfeff]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 border-t border-[#161e30]">
              <a
                href={profile.resumeUrl}
                download
                className="inline-block py-2 text-sm text-[#fec544] font-semibold"
              >
                Download Resume (PDF) ↓
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
