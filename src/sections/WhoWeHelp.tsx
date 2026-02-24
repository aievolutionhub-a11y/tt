import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sprout, TrendingUp, Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WhoWeHelp() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.audience-card');

      // Header animation
      gsap.fromTo(headerRef.current,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards animation
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const audiences = [
    {
      icon: Sprout,
      title: 'Seed–Series A',
      description: 'You need CFO discipline without the full-time cost.',
    },
    {
      icon: TrendingUp,
      title: 'SMBs Ready to Scale',
      description: 'You\'re hiring fast and need systems to keep up.',
    },
    {
      icon: Briefcase,
      title: 'Professional Services',
      description: 'You sell expertise—your ops should feel expert too.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-flowing bg-primary-dark z-[80] py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-16">
        <span className="font-mono-label text-cream-muted mb-4 block">
          WHO WE HELP
        </span>
        <h2 className="font-heading text-h2 font-semibold text-cream">
          Built for operators, not theorists.
        </h2>
      </div>

      {/* Cards */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto"
      >
        {audiences.map((audience, i) => (
          <div
            key={i}
            className="audience-card card-glass p-7 min-h-[240px] flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center mb-6">
              <audience.icon className="w-6 h-6 text-indigo" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-cream mb-3">
              {audience.title}
            </h3>
            <p className="text-cream-muted text-body flex-grow">
              {audience.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
