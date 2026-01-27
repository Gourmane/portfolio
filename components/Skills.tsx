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

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-20">
          <ScrollReveal variant="fade-up" className="text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6 leading-none">
              Tech <span className="text-brand-orange">Stack</span>
            </h2>
            <p className="text-brand-text max-w-2xl mx-auto text-lg leading-relaxed">
              A tactile collection of the technologies I use to build digital experiences.
            </p>
          </ScrollReveal>
        </div>

        {/* Keyboard Chassis */}
        <ScrollReveal variant="zoom-in" delay={0.2} duration={0.8} className="
          bg-brand-surface 
          p-4 sm:p-8 rounded-[2rem] 
          border-b-[8px] border-r-[8px] border-black/40 
          shadow-2xl
          mx-auto max-w-5xl
          relative
        ">
          <div className="bg-[#151515] rounded-[1.5rem] p-3 sm:p-5 border border-white/5 shadow-inner">
            <div className="flex flex-col gap-3 sm:gap-4">
              {rows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 justify-center w-full">
                  {row.map((skill, keyIndex) => (
                    <TiltCard
                      key={skill.name}
                      intensity={20}
                      className={`${skill.width ? skill.width : 'flex-1 min-w-[4rem] sm:min-w-[5rem] max-w-[6rem] sm:max-w-[7rem]'} h-16 sm:h-20`}
                    >
                      <KeyCapContent skill={skill} />
                    </TiltCard>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};


const KeyCapContent = ({ skill }: { skill: SkillKey }) => {
  return (
    <div className="
      absolute inset-0 bottom-[4px]
      bg-[#222222]
      rounded-lg sm:rounded-xl
      border-b-[4px] border-[#111]
      group-hover:border-b-[1px] 
      group-hover:translate-y-[3px]
      transition-all duration-100 ease-out
      shadow-lg
    ">
      {/* Key Surface */}
      <div className="
         absolute inset-0
         bg-gradient-to-br from-[#2a2a2a] to-[#222222]
         rounded-lg sm:rounded-xl
         border-t border-white/10 border-x border-white/5
         flex flex-col items-center justify-center
         group-hover:from-[#252525] group-hover:to-[#1a1a1a]
         group-hover:shadow-[inset_0_0_20px_rgba(255,210,51,0.1)]
         group-hover:border-brand-orange/30
      ">
        <div className="transform group-hover:scale-110 transition-transform duration-300">
          {skill.iconClass ? (
            <i className={`${skill.iconClass} text-3xl sm:text-4xl text-brand-blue group-hover:text-brand-orange transition-colors drop-shadow-[0_0_8px_rgba(255,210,51,0.5)]`}></i>
          ) : (
            <span className="font-bold font-mono text-xs sm:text-sm text-brand-blue group-hover:text-brand-orange transition-colors whitespace-nowrap px-2 drop-shadow-[0_0_8px_rgba(255,210,51,0.5)]">
              {skill.label}
            </span>
          )}
        </div>

        {/* LED Indicator */}
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-brand-blue/30 group-hover:bg-brand-orange group-hover:shadow-[0_0_5px_#FFD233] transition-all duration-300"></div>
      </div>
    </div>
  );
};