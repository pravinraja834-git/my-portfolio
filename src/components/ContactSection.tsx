import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'pravinraja834@gmail.com',
    href: 'mailto:pravinraja834@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 94988 30875',
    // wa.me requires digits only — no +, no spaces, no hyphens
    href: 'https://wa.me/919498830875',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/pravinraj-raja',
    href: 'https://www.linkedin.com/in/pravinraj-raja',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@pravinraj-raja',
    href: 'https://github.com/pravinraja834-git',
  },
];

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#0C0C0C] px-4 sm:px-6 md:px-8 lg:px-10 pt-16 sm:pt-20 md:pt-24 lg:pt-32 pb-12 sm:pb-16 md:pb-20"
    >
      {/* Heading */}
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-3 sm:mb-4"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 160px)' }}
        >
          Get in touch
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="text-center font-light uppercase tracking-widest text-[#D7E2EA]/60 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
          style={{ fontSize: 'clamp(0.8rem, 1.2vw, 1rem)' }}
        >
          Pick whichever channel suits you
        </p>
      </FadeIn>

      {/* Contact cards */}
          <div className="mx-auto grid max-w-5xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
        {CONTACT_METHODS.map((method, i) => {
          const Icon = method.icon;
          const isExternal = method.href.startsWith('http');

          return (
            <FadeIn key={method.label} delay={i * 0.1} y={30}>
              <a
                href={method.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group relative flex h-full flex-col justify-between gap-6 sm:gap-7 md:gap-8 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-4 sm:p-5 md:p-6 transition-all duration-300 hover:border-[#D7E2EA]/60 hover:bg-[#1a1a20] hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-full border border-[#D7E2EA]/20 p-2.5 sm:p-3 transition-colors duration-300 group-hover:border-[#D7E2EA]/50">
                    <Icon
                      className="text-[#D7E2EA]"
                      size={18}
                      strokeWidth={1.5}
                    />
                  </div>
                  <ArrowUpRight
                    className="text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-[#D7E2EA] group-hover:rotate-12"
                    size={18}
                    strokeWidth={1.5}
                  />
                </div>

                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <span
                    className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
                    style={{ fontSize: 'clamp(0.65rem, 1vw, 0.85rem)' }}
                  >
                    {method.label}
                  </span>
                  <span
                    className="font-medium text-[#D7E2EA] break-all"
                    style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}
                  >
                    {method.value}
                  </span>
                </div>
              </a>
            </FadeIn>
          );
        })}
      </div>

      {/* Footer line */}
      <FadeIn delay={0.4} y={20}>
        <div className="mx-auto mt-12 sm:mt-16 md:mt-20 lg:mt-28 flex max-w-5xl flex-col items-center gap-2 sm:gap-3 border-t border-[#D7E2EA]/10 pt-6 sm:pt-7 md:pt-8 text-center sm:flex-row sm:justify-between">
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50 text-xs sm:text-sm"
            style={{ fontSize: 'clamp(0.7rem, 1vw, 0.85rem)' }}
          >
            © 2026 Pravinraj Raja
          </span>
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50 text-xs sm:text-sm"
            style={{ fontSize: 'clamp(0.7rem, 1vw, 0.85rem)' }}
          >
            Designed & built in Delhi
          </span>
        </div>
      </FadeIn>
    </section>
  );
};

export default ContactSection;
