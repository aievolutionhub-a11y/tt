import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.pricing-card');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Phase 1 (0-30%): Entrance
      scrollTl.fromTo(portraitRef.current,
        { x: '50vw', scale: 1.08, opacity: 0.6 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(contentRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      if (cards) {
        scrollTl.fromTo(cards,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, ease: 'none' },
          0.1
        );
      }

      // Phase 2 (30-70%): Settle

      // Phase 3 (70-100%): Exit
      scrollTl.fromTo(contentRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(overlayRef.current,
        { y: '100%' },
        { y: '0%', ease: 'power2.inOut' },
        0.8
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const plans = [
    {
      name: 'Core',
      price: '$4,500',
      period: '/mo',
      description: 'AI reporting + weekly briefings',
      features: ['Financial forecasting', 'Cash flow tracking', 'Investor updates', 'Weekly dashboards'],
      recommended: false,
    },
    {
      name: 'Growth',
      price: '$8,500',
      period: '/mo',
      description: 'Multi-agent system + dashboards',
      features: ['Everything in Core', 'Sales pipeline AI', 'CRM automation', 'Chief of Staff support', 'Priority support'],
      recommended: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Dedicated oversight + compliance',
      features: ['Everything in Growth', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee', 'Compliance support'],
      recommended: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-primary-dark z-[70]"
    >
      {/* Left Content */}
      <div
        ref={contentRef}
        className="absolute left-0 top-0 w-full md:w-[54vw] h-full flex flex-col justify-center px-[6vw] z-10"
        style={{ transform: 'translateX(-40vw)', opacity: 0 }}
      >
        {/* Eyebrow */}
        <span className="font-mono-label text-cream-muted mb-4">
          PRICING
        </span>

        {/* Headline */}
        <h2 className="font-heading text-h2 font-semibold text-cream max-w-[90vw] md:max-w-[42vw] mb-6">
          Predictable pricing. No surprise headcount.
        </h2>

        {/* Body */}
        <p className="text-body text-cream-muted max-w-[90vw] md:max-w-[38vw] mb-10">
          Choose a tier. We'll configure the right mix of AI agents and oversight for your stage.
        </p>

        {/* Pricing Cards */}
        <div ref={cardsRef} className="flex gap-4 mb-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card flex-1 p-5 rounded-card border ${
                plan.recommended
                  ? 'border-indigo/50 bg-indigo/5'
                  : 'border-white/10 bg-white/[0.03]'
              }`}
              style={{ transform: 'translateY(24px)', opacity: 0 }}
            >
              {plan.recommended && (
                <span className="text-xs font-mono text-indigo mb-2 block">
                  RECOMMENDED
                </span>
              )}
              <h3 className="font-heading text-lg font-semibold text-cream mb-1">
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-heading text-2xl font-bold text-cream">
                  {plan.price}
                </span>
                <span className="text-cream-muted text-sm">{plan.period}</span>
              </div>
              <p className="text-cream-muted text-xs mb-4">{plan.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 px-6 py-3 bg-indigo text-cream font-medium rounded-button hover:bg-indigo/90 transition-colors w-fit"
        >
          Get a proposal
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right Portrait */}
      <div
        ref={portraitRef}
        className="absolute right-0 top-0 w-full md:w-[46vw] h-full opacity-30 md:opacity-100"
        style={{ transform: 'translateX(50vw)', opacity: 0.6 }}
      >
        <img
          src="/portrait_pricing.jpg"
          alt="Professional"
          className="w-full h-full object-cover"
        />
        {/* Gradient fade at seam */}
        <div
          className="absolute top-0 left-0 w-full md:w-[40%] h-full"
          style={{
            background: 'linear-gradient(270deg, transparent 0%, rgba(7,10,18,0.65) 50%, rgba(7,10,18,1) 100%)'
          }}
        />
      </div>

      {/* Transition Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-navy pointer-events-none"
        style={{ transform: 'translateY(100%)' }}
      />
    </section>
  );
}
