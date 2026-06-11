import FadeIn from './FadeIn';


const SERVICES = [
  {
    number: '01',
    title: 'UI/UX Design',
    description:
      'Designing clean, intuitive interfaces that prioritise user flow, hierarchy, and visual clarity — turning ideas into experiences people actually enjoy using.',
  },
  {
    number: '02',
    title: 'Front-end Development',
    description:
      'Building responsive, performant web apps with React, javascript, and Tailwind — pixel-perfect on every screen, deployed seamlessly on Vercel.',
  },
  {
    number: '03',
    title: 'Data Analysis & Visualization',
    description:
      'Exploring datasets with Python (Pandas, NumPy, Seaborn) and Power BI — turning raw numbers into clear insights and dashboards stakeholders can act on.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[30px] sm:rounded-t-[40px] md:rounded-t-[50px] lg:rounded-t-[60px] px-4 sm:px-6 md:px-8 lg:px-10 py-16 sm:py-20 md:py-24 lg:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-12 sm:mb-16 md:mb-20 lg:mb-28 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 md:gap-10 lg:gap-14 py-6 sm:py-8 md:py-10 lg:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 140px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-2 sm:gap-3 md:gap-4 pt-0 sm:pt-1 md:pt-2 flex-1">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(1rem, 2vw, 2rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.5vw, 1.15rem)',
                    opacity: 0.65,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
