import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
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

      // Phase 2 (30-70%): Settle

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

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-primary-dark z-[90]"
    >
      {/* Left Portrait */}
      <div
        ref={portraitRef}
        className="absolute left-0 top-0 w-full md:w-[46vw] h-full opacity-30 md:opacity-100"
        style={{ transform: 'translateX(-50vw)', opacity: 0.6 }}
      >
        <img
          src="/portrait_about.jpg"
          alt="Founder"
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
          ABOUT
        </span>

        {/* Headline */}
        <h2 className="font-heading text-h2 font-semibold text-cream max-w-[90vw] md:max-w-[40vw] mb-8">
          Built by an operator who needed this.
        </h2>

        {/* Body */}
        <p className="text-body text-cream-muted max-w-[90vw] md:max-w-[38vw] mb-8">
          I'm a private equity investor and fractional CFO. I work with founders 
          who are great at product—but exhausted by ops. This system was built to 
          give them leverage.
        </p>

        {/* Signature */}
        <div className="mb-10">
          <span className="text-cream font-medium">— TT, Founder</span>
        </div>

        {/* CTA */}
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 text-indigo hover:text-cream transition-colors w-fit"
        >
          Meet the team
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
