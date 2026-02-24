import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp, Users, Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Solution() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.word');
      const chips = chipsRef.current?.querySelectorAll('.chip');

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

      if (words) {
        scrollTl.fromTo(words,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        );
      }

      if (chips) {
        scrollTl.fromTo(chips,
          { y: 18, scale: 0.98, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, stagger: 0.04, ease: 'none' },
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

  const headlineText = "A fractional AI executive team—integrated, measurable, fast.";

  const capabilities = [
    { icon: TrendingUp, text: 'CFO-grade reporting' },
    { icon: Users, text: 'Chief of Staff coordination' },
    { icon: Target, text: 'Sales & outreach systems' },
  ];

  return (
    <section
      ref={sectionRef}
      id="solution"
      className="section-pinned bg-primary-dark z-30"
    >
      {/* Left Content */}
      <div
        ref={contentRef}
        className="absolute left-0 top-0 w-full md:w-[54vw] h-full flex flex-col justify-center px-[6vw] z-10"
        style={{ transform: 'translateX(-40vw)', opacity: 0 }}
      >
        {/* Eyebrow */}
        <span className="font-mono-label text-cream-muted mb-4">
          THE SOLUTION
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading text-h2 font-semibold text-cream max-w-[90vw] md:max-w-[42vw] mb-8"
        >
          {headlineText.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em]">
              {word}
            </span>
          ))}
        </h2>

        {/* Body */}
        <p className="text-body text-cream-muted max-w-[90vw] md:max-w-[38vw] mb-10">
          We design agents that run finance, operations, and growth workflows. 
          You get senior output without the senior overhead.
        </p>

        {/* Capability Chips */}
        <div ref={chipsRef} className="flex flex-wrap gap-3 mb-10">
          {capabilities.map((cap, i) => (
            <div
              key={i}
              className="chip flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/10"
              style={{ transform: 'translateY(18px) scale(0.98)', opacity: 0 }}
            >
              <cap.icon className="w-5 h-5 text-indigo" />
              <span className="text-cream text-sm font-medium">{cap.text}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button 
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 text-indigo hover:text-cream transition-colors w-fit"
        >
          Explore services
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
          src="/portrait_solution.jpg"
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
