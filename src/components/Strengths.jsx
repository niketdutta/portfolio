import React from 'react';

const Strengths = () => {
  const experiences = [
    {
      company: 'Portacaba',
      role: 'Brand & Visual Creative Lead (In-House)',
      period: 'April 2025 - Present'
    },
    {
      company: 'Wevitation',
      role: 'UI/UX and Graphic Designer (Contract)',
      period: 'Oktober 2024 - 2025'
    },
    {
      company: 'BBGP Kemendikdasmen',
      role: 'Creative Designer Intern',
      period: 'Sept 2024 - Jan 2025'
    },
    {
      company: 'Telkom CorpU',
      role: 'Graphic Designer Intern (MSIB)',
      period: 'Feb 2024 - Juni 2024'
    }
  ];

  const educations = [
    {
      period: '2021 - Present',
      school: 'Institute Technology National Bandung (ITENAS)'
    },
    {
      period: '2019 - 2021',
      school: 'PGII 2 Senior High School'
    }
  ];

  const skillsList = [
    'Leadership',
    'Team Work',
    'Design',
    'Problem Solving',
    'Confident',
    'Creative'
  ];

  const interestsList = [
    'Art, Sketch, and Croquis',
    'Graphic Design and UI/UX',
    'Business',
    'Digital Marketing'
  ];

  const softwares = [
    'Figma',
    'Canva',
    'Adobe Illustrator',
    'Photoshop',
    'Capcut'
  ];

  return (
    <div className="max-w-7xl mx-auto px-gutter py-section-gap relative">
      {/* Background Decorators */}
      <div 
        className="absolute top-0 left-0 -translate-x-1/2 opacity-10 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="material-symbols-outlined text-[300px]" style={{ fontVariationSettings: "'opsz' 48" }}>
          visibility
        </span>
      </div>

      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-end justify-between mb-16">
        <div>
          <h2 className="font-display-xl text-white spray-paint">THIS IS MY</h2>
          <h2 className="font-display-xl text-primary mt-[-20px]">STRENGTHS!</h2>
        </div>
        <div className="hand-drawn-border p-4 mb-4 hidden md:block select-none">
          <p className="font-subheading text-primary italic">I'm so passionate about this!</p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Experiences Card */}
        <div 
          id="experience"
          className="md:col-span-8 glass-card rounded-xl p-8 border-l-4 border-l-primary"
        >
          <div className="flex items-center gap-4 mb-8">
            <span 
              className="material-symbols-outlined text-primary text-4xl" 
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <h3 className="font-headline-lg text-white">Experiences</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
            {experiences.map((exp, index) => (
              <div key={index} className="space-y-1 group">
                <p className="text-primary font-bold transition-colors duration-300 group-hover:text-primary-container">
                  {exp.company}
                </p>
                <p className="text-on-surface font-subheading text-lg leading-snug">
                  {exp.role}
                </p>
                <p className="text-on-surface-variant text-label-sm uppercase tracking-wider">
                  {exp.period}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Educations Card */}
        <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <span 
                className="material-symbols-outlined text-on-primary text-4xl" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                school
              </span>
              <h3 className="font-headline-lg-mobile text-on-primary">Educations</h3>
            </div>
            
            <div className="space-y-6">
              {educations.map((edu, index) => (
                <div key={index} className="space-y-1">
                  <p className="font-bold text-on-primary-fixed-variant">{edu.period}</p>
                  <p className="font-subheading leading-tight text-on-primary">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-on-primary/20" aria-hidden="true">
            <span className="material-symbols-outlined text-6xl opacity-30 select-none">
              verified
            </span>
          </div>
        </div>

        {/* Skills Card */}
        <div 
          id="skills"
          className="md:col-span-4 glass-card rounded-xl p-8 border-t-4 border-t-primary"
        >
          <div className="flex items-center gap-4 mb-6">
            <span 
              className="material-symbols-outlined text-primary text-3xl" 
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bolt
            </span>
            <h3 className="font-headline-lg-mobile text-white">Skills</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {skillsList.map((skill, index) => (
              <div 
                key={index} 
                className="star-bullet text-on-surface-variant text-sm font-medium transition-colors hover:text-primary duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Interests Card */}
        <div className="md:col-span-4 glass-card rounded-xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <span 
              className="material-symbols-outlined text-primary text-3xl" 
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
            <h3 className="font-headline-lg-mobile text-white">Interests</h3>
          </div>
          
          <ul className="space-y-2 text-on-surface-variant text-lg font-subheading">
            {interestsList.map((interest, index) => (
              <li 
                key={index}
                className="transition-colors hover:text-white duration-300 cursor-default"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>

        {/* Software / Tech Stack Card */}
        <div className="md:col-span-4 border-2 border-primary border-dashed rounded-xl p-8 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <span 
              className="material-symbols-outlined text-primary text-3xl" 
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              grid_view
            </span>
            <h3 className="font-headline-lg-mobile text-white">Software</h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {softwares.map((software, index) => (
              <span 
                key={index} 
                className="bg-surface-container px-3 py-1 text-sm border border-outline-variant text-on-surface-variant rounded-md hover:text-primary hover:border-primary transition-all duration-300 cursor-default"
              >
                {software}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Strengths;
