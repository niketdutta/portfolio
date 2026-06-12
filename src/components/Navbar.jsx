import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onOpenHireModal }) => {
  const [activeSection, setActiveSection] = useState('work');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const navLinks = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'strengths', label: 'Journey' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 150) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY = window.scrollY;

      const scrollPosition = window.scrollY + 120;

      for (const link of navLinks) {
        const element = document.getElementById(link.id);

        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const element = document.getElementById(id);

    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });

      setActiveSection(id);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={{
          y: showNavbar ? 0 : -120,
          x: '-50%',
          opacity: showNavbar ? 1 : 0
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 24
        }}
        className="fixed top-6 left-1/2 z-50 w-[90%] max-w-4xl"
      >
        <nav
          className="
            flex items-center justify-between
            gap-8
            px-6 py-3 md:px-8 md:py-4
            rounded-full
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            shadow-2xl
          "
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, 'work')}
            className="
              text-primary
              font-bold
              tracking-tight
              whitespace-nowrap
              hover:opacity-85
              transition-opacity
            "
          >
            Niket Dutta
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`
                  relative px-4 py-2 rounded-full transition-colors duration-300
                  text-sm font-medium
                  ${
                    activeSection === link.id
                      ? 'text-black font-semibold'
                      : 'text-white/70 hover:text-white'
                  }
                `}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 30
                    }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-primary flex items-center justify-center p-1"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="
                md:hidden
                mt-3
                rounded-3xl
                bg-black/90
                backdrop-blur-xl
                border border-white/10
                p-5
                flex flex-col gap-4
                overflow-hidden
              "
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`
                    py-2 transition-all px-4 rounded-xl
                    ${
                      activeSection === link.id
                        ? 'text-black bg-primary font-semibold'
                        : 'text-white/70 hover:text-white'
                    }
                  `}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;
