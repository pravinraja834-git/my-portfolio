import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

interface ProjectData {
  number: string;
  category: string;
  name: string;
  liveUrl: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

const PROJECTS: ProjectData[] = [
    {
        number: '01',
        category: 'Personal',
        name: 'Geo-Reminder',
        liveUrl: 'https://geo-reminder-black.vercel.app/',
        col1Image1: '/geo.png',
        col1Image2: '/geo1.png',
        col2Image: '/geo2.png',
      },
  {
      number: '02',
      category: 'Personal',
      name: 'SmartInterview',
      liveUrl: 'https://smart-interview-rouge.vercel.app/',
      col1Image1: '/interview.png',
      col1Image2: '/interview1.png',
      col2Image: '/interview2.png',
    },
];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  total: number;
  containerRef: React.RefObject<HTMLDivElement>;
}

const ProjectCard = ({ project, index, total, containerRef }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Scroll progress for THIS card relative to the whole projects scroll range.
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Cards further down the stack stay full-size; earlier cards scale DOWN
  // as later cards stack on top of them.
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-16 sm:top-20 md:top-24 lg:top-32 h-auto sm:h-[85vh] w-full mb-6 sm:mb-0"
      style={{ top: `${64 + index * 28}px` }}
    >
      <motion.article
        style={{ scale }}
        className="origin-top mx-auto h-full w-full flex flex-col gap-3 sm:gap-4 md:gap-6 lg:gap-8 rounded-[20px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-3 sm:p-4 md:p-6 lg:p-8"
      >
          {/* Top row: number + meta + button */}
                  <div className="flex flex-col items-start gap-3 sm:gap-4">
                    <div className="flex flex-row items-start gap-2 sm:gap-4 md:gap-6 lg:gap-10 min-w-0 w-full">
                      <div
                        className="shrink-0 font-black text-[#D7E2EA] leading-none"
                        style={{ fontSize: 'clamp(2rem, 8vw, 140px)' }}
                      >
                        {project.number}
                      </div>

                      <div className="flex flex-col gap-0.5 sm:gap-1 md:gap-2 pt-0 sm:pt-1 md:pt-2 lg:pt-4 min-w-0 flex-1">
                        <span
                          className="font-light uppercase tracking-widest text-[#D7E2EA]/60"
                          style={{ fontSize: 'clamp(0.65rem, 1vw, 1rem)' }}
                        >
                          {project.category}
                        </span>
                        <h3
                          className="font-medium uppercase text-[#D7E2EA] leading-tight"
                          style={{ fontSize: 'clamp(1rem, 1.8vw, 2.1rem)' }}
                        >
                          {project.name}
                        </h3>
                      </div>
                    </div>

                    <div className="shrink-0 w-full sm:w-auto">
                      <LiveProjectButton href={project.liveUrl} className="w-full sm:w-auto" />
                    </div>
                  </div>

        {/* Bottom row: two-column image grid - Stacks on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-[40%_60%] gap-2 sm:gap-3 md:gap-4 lg:gap-5 flex-1 min-h-0">
          {/* Left column - 2 stacked */}
          <div className="flex flex-col gap-2 sm:gap-3 md:gap-4 lg:gap-5 min-h-0">
            <div
              className="overflow-hidden rounded-[15px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-[60px]"
              style={{ height: 'clamp(100px, 20vw, 230px)' }}
            >
              <img
                src={project.col1Image1}
                alt={`${project.name} preview 1`}
                className="h-full w-full object-cover"
                loading="lazy"
                draggable={false}
              />
            </div>
            <div
              className="overflow-hidden rounded-[15px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-[60px]"
              style={{ height: 'clamp(100px, 20vw, 340px)' }}
            >
              <img
                src={project.col1Image2}
                alt={`${project.name} preview 2`}
                className="h-full w-full object-cover"
                loading="lazy"
                draggable={false}
              />
            </div>
          </div>

          {/* Right column - 1 tall */}
          <div className="overflow-hidden rounded-[15px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-[60px] min-h-0">
            <img
              src={project.col2Image}
              alt={`${project.name} preview 3`}
              className="h-full w-full object-cover"
              loading="lazy"
              draggable={false}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
};

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="projects"
      className="relative z-10 -mt-8 sm:-mt-10 md:-mt-12 lg:-mt-14 w-full rounded-t-[30px] sm:rounded-t-[40px] md:rounded-t-[50px] lg:rounded-t-[60px] bg-[#0C0C0C] px-3 sm:px-4 md:px-6 lg:px-10 pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-16 sm:pb-20 md:pb-24"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-12 sm:mb-16 md:mb-20 lg:mb-28"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-7xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            containerRef={containerRef}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
