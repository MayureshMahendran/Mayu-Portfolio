import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { Linkedin, Github } from './Icons';

const iconMap = {
  linkedin: Linkedin,
  github: Github,
  mail: Mail,
  phone: Phone,
};

const SocialLinks = ({ links = [], className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map((item, index) => {
        const IconComponent = iconMap[item.icon] || Mail;
        return (
          <a
            key={index}
            href={item.url}
            target={item.url.startsWith('http') ? '_blank' : undefined}
            rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={item.name}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#101624] border border-[#1c263d] text-[#fdfeff] transition-all duration-300 hover:bg-[#fec544] hover:text-[#070d1b] hover:border-[#fec544] hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(254,197,68,0.3)]"
          >
            <IconComponent className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
