import React, { useState, useEffect } from 'react';

const Navbar = ({ onOpenHireModal }) => {
  const [activeSection, setActiveSection] = useState('work');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const navLinks = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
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
      <header
        className={`
          fixed top-6 left-1/2 -translate-x-1/2 z-50
          transition-all duration-500
          ${
            showNavbar
              ? 'translate-y-0 opacity-100'
              : '-translate-y-32 opacity-0'
          }
        `}
      >
        <nav
          className="
            flex items-center justify-between
            gap-8
            px-8 py-4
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
            "
          >
            Niket Dutta
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`
                  transition-all duration-300
                  text-sm font-medium
                  ${
                    activeSection === link.id
                      ? 'text-primary'
                      : 'text-white/70 hover:text-white'
                  }
                `}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenHireModal}
              className="
                hidden md:block
                px-5 py-2
                rounded-full
                bg-primary
                text-black
                font-semibold
                hover:scale-105
                transition-all duration-300
              "
            >
              Hire Me
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-primary"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className="
              md:hidden
              mt-3
              rounded-3xl
              bg-black/80
              backdrop-blur-xl
              border border-white/10
              p-5
              flex flex-col gap-4
            "
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`
                  py-2 transition-all
                  ${
                    activeSection === link.id
                      ? 'text-primary'
                      : 'text-white/70'
                  }
                `}
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={onOpenHireModal}
              className="
                mt-2
                py-3
                rounded-full
                bg-primary
                text-black
                font-semibold
              "
            >
              Hire Me
            </button>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
