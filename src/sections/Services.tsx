import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, FileText, Mail, Users, Megaphone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.service-card');

      // Header animation
      gsap.fromTo(headerRef.current,
        { y: 24, opacity: 0 },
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
            { y: 40, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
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

  const services = [
    {
      icon: TrendingUp,
      title: 'AI CFO',
      description: 'Forecasting, reporting, cash flow, investor updates.',
    },
    {
      icon: FileText,
      title: 'AI Chief of Staff',
      description: 'Meeting notes, follow-ups, coordination, docs.',
    },
    {
      icon: Mail,
      title: 'AI VP Sales',
      description: 'Outreach, CRM hygiene, pipeline reviews.',
    },
    {
      icon: Megaphone,
      title: 'AI VP Marketing',
      description: 'Content strategy, campaign management, lead generation, analytics.',
    },
    {
      icon: Users,
      title: 'AI Talent Ops',
      description: 'Sourcing, scheduling, onboarding workflows.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-flowing bg-primary-dark z-40 py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-16">
        <span className="font-mono-label text-cream-muted mb-4 block">
          SERVICES
        </span>
        <h2 className="font-heading text-h2 font-semibold text-cream mb-6">
          Five executives. One system.
        </h2>
        <p className="text-body text-cream-muted">
          Each service is designed as an AI-augmented workflow—supported by human oversight where it matters.
        </p>
      </div>

      {/* Cards Grid */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto"
      >
        {services.map((service, i) => (
          <div
            key={i}
            className="service-card card-glass p-7 min-h-[280px] flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center mb-6">
              <service.icon className="w-6 h-6 text-indigo" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-cream mb-3">
              {service.title}
            </h3>
            <p className="text-cream-muted text-body flex-grow">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
