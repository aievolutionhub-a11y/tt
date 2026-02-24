import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Rocket, RefreshCw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const steps = stepsRef.current?.querySelectorAll('.step-card');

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

      // Steps animation
      if (steps) {
        steps.forEach((step, i) => {
          gsap.fromTo(step,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }

      // Connector line draw animation
      if (lineRef.current) {
        const length = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length
        });

        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 70%',
            end: 'bottom 50%',
            scrub: 1
          }
        });
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Discovery',
      description: 'Map your workflows, tools, and decision points.',
    },
    {
      icon: PenTool,
      number: '02',
      title: 'Design',
      description: 'Build agents, dashboards, and handoff rules.',
    },
    {
      icon: Rocket,
      number: '03',
      title: 'Deploy',
      description: 'Integrate into your stack with human oversight.',
    },
    {
      icon: RefreshCw,
      number: '04',
      title: 'Optimize',
      description: 'Measure, refine, and expand capabilities.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="section-flowing bg-primary-dark z-[60] py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-16">
        <span className="font-mono-label text-cream-muted mb-4 block">
          HOW IT WORKS
        </span>
        <h2 className="font-heading text-h2 font-semibold text-cream">
          Deploy in weeks. Run forever.
        </h2>
      </div>

      {/* Steps */}
      <div ref={stepsRef} className="relative max-w-[1100px] mx-auto">
        {/* Connector Line (SVG) */}
        <svg
          className="absolute top-1/2 left-0 w-full h-2 -translate-y-1/2 hidden md:block"
          preserveAspectRatio="none"
        >
          <path
            ref={lineRef}
            d="M 50 1 L 1050 1"
            stroke="rgba(79, 109, 255, 0.3)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="step-card card-glass p-6 relative"
            >
              {/* Step Number */}
              <div className="absolute -top-3 left-6 px-3 py-1 bg-indigo rounded-full">
                <span className="text-xs font-mono font-bold text-cream">
                  {step.number}
                </span>
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center mb-4 mt-4">
                <step.icon className="w-6 h-6 text-indigo" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-semibold text-cream mb-2">
                {step.title}
              </h3>
              <p className="text-cream-muted text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
