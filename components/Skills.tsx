import React, { useEffect, useState, useRef } from 'react';
import { ScrollReveal } from './ui/ScrollReveal';
import { TiltCard } from './ui/TiltCard';

interface SkillKey {
  name: string;
  iconClass?: string;
  label?: string;
  width?: string;
}

export const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const rows: SkillKey[][] = [
    [
      { name: 'HTML5', iconClass: 'devicon-html5-plain' },
      { name: 'CSS3', iconClass: 'devicon-css3-plain' },
      { name: 'JavaScript', iconClass: 'devicon-javascript-plain' },
      { name: 'React', iconClass: 'devicon-react-original' },
      { name: 'Bootstrap', iconClass: 'devicon-bootstrap-plain' },
      { name: 'Tailwind', iconClass: 'devicon-tailwindcss-original' },
    ],
    [
      { name: 'PHP', iconClass: 'devicon-php-plain', width: 'min-w-[5rem] sm:min-w-[7rem]' },
      { name: 'MySQL', iconClass: 'devicon-mysql-plain' },
      { name: 'Python', iconClass: 'devicon-python-plain' },
      { name: 'Git', iconClass: 'devicon-git-plain' },
      { name: 'GitHub', iconClass: 'devicon-github-original' },
      { name: 'GitLab', iconClass: 'devicon-gitlab-plain' },
    ],
    [
      { name: 'Figma', iconClass: 'devicon-figma-plain', width: 'min-w-[6rem] sm:min-w-[8rem]' },
      { name: 'JIRA', iconClass: 'devicon-jira-plain' },
      { name: 'UML', label: 'UML' },
      { name: 'MCD', label: 'MCD' },
      { name: 'MLD', label: 'MLD' },
      { name: 'OOP', label: 'OOP' },
    ],
    [
      { name: 'Agile Scrum', label: 'AGILE SCRUM', width: 'w-full max-w-[20rem]' },
    ]
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-32 relative overflow-hidden select-none z-20">
      <div className="max-w-6xl mx-auto px-4 relative z-10">

        <div className="flex flex-col items-center justify-center mb-20">
          <ScrollReveal variant="fade-up" className="text-center min-h-[120px] w-full flex flex-col items-center justify-center">
            <div className="relative h-16 md:h-20 w-full overflow-hidden flex items-center justify-center">
              <h2 className={`absolute left-1/2 -translate-x-1/2 transition-all duration-300 ease-out transform ${hoveredSkill ? '-translate-y-12 opacity-0 blur-sm' : 'translate-y-0 opacity-100 blur-0'} text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none`}>
                Tech <span className="text-brand-orange">Stack</span>
              </h2>
              {/* Dynamic Skill Name with Key for Re-triggering Animation */}
              <h2 
                key={hoveredSkill}
                className={`absolute left-1/2 -translate-x-1/2 transition-all duration-300 ease-out transform ${hoveredSkill ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-12 opacity-0 blur-sm'} text-4xl md:text-6xl font-bold text-brand-orange tracking-tighter leading-none uppercase whitespace-nowrap`}
              >
                {hoveredSkill}
              </h2>
            </div>
            <p className="text-brand-text max-w-2xl mx-auto text-lg leading-relaxed mt-4 transition-colors duration-500">
              {hoveredSkill ? "Expertise & Professional Tools" : "A tactile collection of the technologies I use to build digital experiences."}
            </p>
          </ScrollReveal>
        </div>

        {/* Keyboard Chassis Wrapper */}
        <div onMouseLeave={() => setHoveredSkill(null)} className="mx-auto max-w-5xl relative">
          <ScrollReveal variant="zoom-in" delay={0.2} duration={0.8} className="
            bg-brand-surface 
            p-4 sm:p-8 rounded-[2rem] 
            border-b-[8px] border-r-[8px] border-black/40 
            shadow-2xl
          ">
            <div className="bg-[#151515] rounded-[1.5rem] p-3 sm:p-5 border border-white/5 shadow-inner">
              <div className="flex flex-col gap-3 sm:gap-4">
                {rows.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 justify-center w-full">
                    {row.map((skill, keyIndex) => (
                      <div 
                        key={skill.name} 
                        className={`${skill.width ? skill.width : 'flex-1 min-w-[4rem] sm:min-w-[5rem] max-w-[6rem] sm:max-w-[7rem]'} h-16 sm:h-20 group`}
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                      >
                        <TiltCard intensity={20} className="w-full h-full">
                          <KeyCapContent skill={skill} />
                        </TiltCard>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};


const KeyCapContent = ({ skill }: { skill: SkillKey }) => {
  // Granular font size and layout logic
  const renderSkillName = (name: string) => {
    // Check if name has spaces (e.g., "Agile Scrum")
    const words = name.split(' ');
    
    if (words.length > 1) {
      return (
        <div className="flex flex-col items-center justify-center space-y-0.5">
          {words.map((word, i) => (
            <span key={i} className={`${word.length > 8 ? 'text-[7px]' : 'text-[9px]'} font-black leading-tight uppercase`}>
              {word}
            </span>
          ))}
        </div>
      );
    }

    // Single word scaling
    let fontSize = 'text-[11px]';
    if (name.length > 10) fontSize = 'text-[7.5px]';
    else if (name.length > 8) fontSize = 'text-[9px]';
    else if (name.length > 6) fontSize = 'text-[10px]';

    return (
      <span className={`${fontSize} font-black uppercase tracking-tight leading-none`}>
        {name}
      </span>
    );
  };

  return (
    <div className="
      absolute inset-0 bottom-[4px]
      bg-[#222222]
      rounded-lg sm:rounded-xl
      border-b-[4px] border-[#111]
      group-hover:border-b-[1px] 
      group-hover:translate-y-[3px]
      transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
      shadow-lg
      [perspective:1000px]
    ">
      {/* 3D Flip Container */}
      <div className="relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        
        {/* Front: Icon/Label */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] to-[#222222] rounded-lg sm:rounded-xl border-t border-white/10 border-x border-white/5 flex flex-col items-center justify-center [backface-visibility:hidden]">
          <div className="transform transition-transform duration-300 group-hover:scale-110">
            {skill.iconClass ? (
              <i className={`${skill.iconClass} text-3xl sm:text-4xl text-brand-blue transition-colors duration-300 group-hover:text-brand-orange`}></i>
            ) : (
              <span className="font-bold font-mono text-xs sm:text-sm text-brand-blue transition-colors duration-300 group-hover:text-brand-orange whitespace-nowrap px-2">
                {skill.label}
              </span>
            )}
          </div>
          {/* LED Indicator */}
          <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-brand-blue/30 group-hover:bg-brand-orange transition-all duration-300 shadow-[0_0_8px_rgba(var(--brand-primary-rgb),0)] group-hover:shadow-[0_0_8px_rgba(var(--brand-primary-rgb),0.5)]"></div>
        </div>

        {/* Back: Skill Name */}
        <div className="absolute inset-0 bg-brand-orange rounded-lg sm:rounded-xl flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] px-1 shadow-[inset_0_0_15px_rgba(0,0,0,0.3)]">
          <div className="text-brand-dark w-full text-center px-0.5">
            {renderSkillName(skill.name)}
          </div>
        </div>
      </div>
    </div>
  );
};
