import { label } from 'framer-motion/client';
import React from 'react';

const Footer = () => {
  const socialLinks = [
    { label: 'Instagram', url: 'https://www.instagram.com/n1k3t_', id: 'footer-social-instagram' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com', id: 'footer-social-linkedin' },
    { label: 'Email', url: 'mailto:niketdutta@gmail.com', id: 'footer-social-email' },
    {label: 'Github', url: 'https://github.com/PhoenixUchiha', id: 'footer-social-github'}
  ];

  return (
    <footer 
      id="contact"
      className="bg-surface-container-lowest border-t border-outline-variant mt-section-gap"
    >
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-gutter py-margin-page gap-stack-md max-w-7xl mx-auto">
        <div className="text-subheading font-headline-lg text-primary tracking-tighter select-none">
          Niket Dutta
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              id={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant font-label-sm hover:text-primary underline decoration-primary underline-offset-4 transition-all hover:translate-y-[-2px]"
            >
              {link.label}
            </a>
          ))}
        </div>
        
        <div className="text-body-md font-label-sm text-on-surface-variant text-center md:text-right">
          © 2026 Niket Dutta — ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
};

export default Footer;
