import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock, DollarSign, UserX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.word');
      const listItems = listRef.current?.querySelectorAll('li');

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
        { x: '-50vw', scale: 1.08, opacity: 0.6 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(contentRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      if (words) {
        scrollTl.fromTo(words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.05
        );
      }

      if (listItems) {
        scrollTl.fromTo(listItems,
          { x: '6vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        );
      }

      // Phase 2 (30-70%): Settle - hold positions

      // Phase 3 (70-100%): Exit
      scrollTl.fromTo(portraitRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(contentRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(overlayRef.current,
        { x: '-100%' },
        { x: '0%', ease: 'power2.inOut' },
        0.8
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const headlineText = "Startups need senior operators. They can't afford to hire them.";

  const painPoints = [
    { icon: Clock, text: 'Hiring takes 3–6 months.' },
    { icon: DollarSign, text: 'Leadership overhead is expensive and rigid.' },
    { icon: UserX, text: 'Without systems, founders become the bottleneck.' },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-primary-dark z-20"
    >
      {/* Left Portrait */}
      <div
        ref={portraitRef}
        className="absolute left-0 top-0 w-full md:w-[46vw] h-full opacity-30 md:opacity-100"
        style={{ transform: 'translateX(-50vw)', opacity: 0.6 }}
      >
        <img
          src="/portrait_problem.jpg"
          alt="Professional"
          className="w-full h-full object-cover"
        />
        {/* Gradient fade at seam */}
        <div
          className="absolute top-0 right-0 w-full md:w-[40%] h-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(7,10,18,0.65) 50%, rgba(7,10,18,1) 100%)'
          }}
        />
      </div>

      {/* Right Content */}
      <div
        ref={contentRef}
        className="absolute right-0 top-0 w-full md:w-[54vw] h-full flex flex-col justify-center px-[6vw] z-10"
        style={{ transform: 'translateX(40vw)', opacity: 0 }}
      >
        {/* Eyebrow */}
        <span className="font-mono-label text-cream-muted mb-4">
          THE PROBLEM
        </span>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading text-h2 font-semibold text-cream max-w-[90vw] md:max-w-[40vw] mb-8"
        >
          {headlineText.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em]">
              {word}
            </span>
          ))}
        </h2>

        {/* Body */}
        <p className="text-body text-cream-muted max-w-[90vw] md:max-w-[36vw] mb-10">
          Most teams are stuck between two bad options: burn cash on full-time executives, 
          or slow down and miss the window.
        </p>

        {/* Pain Points List */}
        <ul ref={listRef} className="space-y-5 mb-10">
          {painPoints.map((point, i) => (
            <li
              key={i}
              className="flex items-center gap-4 text-cream"
              style={{ transform: 'translateX(6vw)', opacity: 0 }}
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                <point.icon className="w-5 h-5 text-indigo" />
              </div>
              <span className="text-lg">{point.text}</span>
            </li>
          ))}
        </ul>

        {/* CTA Link */}
        <button 
          onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 text-indigo hover:text-cream transition-colors w-fit"
        >
          See the solution
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Transition Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-navy pointer-events-none"
        style={{ transform: 'translateX(-100%)' }}
      />
    </section>
  );
}
