import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import AnimatedText from './AnimatedText';

const ABOUT_TEXT =
  "I am Pravinraj R, a passionate and dedicated engineering student with a strong interest in Web Development, Java Programming, and Data Science. I enjoy learning new technologies and applying my knowledge to solve real-world problems through innovative software solutions.I have experience in developing web applications using HTML, CSS, JavaScript, and Bootstrap, along with object-oriented programming concepts in Java. I am also exploring areas such as Data Analytics, Machine Learning, and Computer Vision to expand my technical skills. Through academic projects, internships, and continuous learning, I strive to improve my problem-solving abilities, teamwork, and communication skills. My goal is to build impactful technology solutions and grow as a software professional in the IT industry.";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 sm:px-6 md:px-8 lg:px-10 py-16 sm:py-20 md:py-24"
    >
      {/* Corner decorative 3D images - Hidden on mobile for better space usage */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[50px] sm:w-[120px] md:w-[160px] lg:w-[210px] hidden sm:block"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[50px] sm:w-[120px] md:w-[160px] lg:w-[180px] hidden sm:block"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[50px] sm:w-[120px] md:w-[160px] lg:w-[210px] hidden sm:block"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
          className="pointer-events-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[55px] sm:w-[130px] md:w-[170px] lg:w-[220px] hidden sm:block"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt=""
          className="w-full h-auto"
          loading="lazy"
          draggable={false}
        />
      </FadeIn>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-start gap-8 sm:gap-12 md:gap-14 lg:gap-16 w-full max-w-5xl mx-auto">
        <FadeIn delay={0} y={40} className="self-center w-full">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

          <div className="flex flex-col items-start gap-10 sm:gap-12 md:gap-16 w-full">
                    <AnimatedText
                      text={ABOUT_TEXT}
                      className="font-medium leading-relaxed text-[#D7E2EA] w-full text-center mx-auto"
                      style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.35rem)' }}
                    />

                    {/* Skills */}
                    <FadeIn delay={0.15} className="w-full">
                      <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
                        {[
                          {
                            label: 'Languages',
                            items: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'],
                          },
                          {
                            label: 'Frameworks & Libraries',
                            items: ['React', 'Tailwind', 'Pandas', 'NumPy', 'Scikit-learn',],
                          },
                          {
                            label: 'Tools & Platforms',
                            items: ['Figma', 'Vercel', 'Git', 'GitHub', 'Power BI', 'Canva', 'Excel'],
                          },
                          {
                            label: 'AI & GenAI',
                            items: ['Gemini', 'Claude', 'OpenAI', 'Prompt engineering'],
                          },
                        ].map((group) => (
                          <div
                            key={group.label}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-4 md:gap-6 w-full"
                          >
                            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 sm:w-40 sm:shrink-0 sm:text-right">
                              {group.label}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/[0.03] px-3 py-1.5 text-xs sm:text-sm text-[#D7E2EA]/80 hover:border-[#D7E2EA]/40 hover:text-[#D7E2EA] transition-colors"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </FadeIn>

                    <FadeIn delay={0.25} className="w-full">
                      <div className="w-full flex justify-center">
                        <ContactButton />
                      </div>
                    </FadeIn>
                  </div>      </div>
    </section>
  );
};

export default AboutSection;
