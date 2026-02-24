import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(eyebrowRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6 }
      );

      // Split headline into words for stagger
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words) {
        tl.fromTo(words,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.04 },
          '-=0.3'
        );
      }

      tl.fromTo(subheadlineRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.2'
      );

      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.2'
      );

      tl.fromTo(glowRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 0.55, scale: 1, duration: 0.8 },
        '-=0.5'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([eyebrowRef.current, subheadlineRef.current, ctaRef.current], { opacity: 1, x: 0 });
            if (words) gsap.set(words, { opacity: 1, x: 0 });
            gsap.set(glowRef.current, { opacity: 0.55, x: 0, scale: 1 });
            gsap.set(overlayRef.current, { x: '100%' });
          }
        }
      });

      // Phase 1 (0-30%): Hold at settle state
      // Phase 2 (30-70%): Hold at settle state
      // Phase 3 (70-100%): Exit

      scrollTl.fromTo(words || [],
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo([eyebrowRef.current, subheadlineRef.current, ctaRef.current],
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(glowRef.current,
        { x: 0, scale: 1, opacity: 0.55 },
        { x: '10vw', scale: 1.08, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(overlayRef.current,
        { x: '100%' },
        { x: '0%', ease: 'power2.inOut' },
        0.8
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const headlineText = "AI executives that work while you sleep.";

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-primary-dark z-10"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero_city_night.jpg"
          alt="City night"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(7,10,18,0.85) 0%, rgba(7,10,18,0.55) 55%, rgba(7,10,18,0.25) 100%)'
          }}
        />
      </div>

      {/* Glow Orb */}
      <div
        ref={glowRef}
        className="absolute right-[-10vw] top-[10vh] w-[52vw] h-[52vw] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(79,109,255,0.28) 0%, transparent 70%)',
          filter: 'blur(80px)',
          opacity: 0
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-[6vw]">
        {/* Eyebrow */}
        <span
          ref={eyebrowRef}
          className="font-mono-label text-cream-muted mb-6 opacity-0"
        >
          FRACTIONAL AI EXECUTIVES
        </span>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-heading text-hero font-semibold text-cream max-w-[90vw] md:max-w-[46vw] mb-6 md:mb-8"
        >
          {headlineText.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em]">
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-body text-cream-muted max-w-[90vw] md:max-w-[38vw] mb-8 md:mb-10 opacity-0"
        >
          We deploy AI CFOs, Chiefs of Staff, VP Sales, and VP Marketing—integrated into your tools, 
          trained on your data, and aligned to your goals.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-4 md:gap-6 opacity-0">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 md:gap-3 px-4 md:px-6 py-3 md:py-4 bg-indigo text-cream font-medium rounded-button hover:bg-indigo/90 transition-colors text-sm md:text-base"
          >
            <Calendar className="w-4 h-4 md:w-5 md:h-5" />
            Book a Discovery Call
          </button>
          <button 
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 text-cream-muted hover:text-cream transition-colors text-sm md:text-base"
          >
            See how it works
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Transition Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-navy pointer-events-none"
        style={{ transform: 'translateX(100%)' }}
      />
    </section>
  );
}
