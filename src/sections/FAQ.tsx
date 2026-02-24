import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const items = accordionRef.current?.querySelectorAll('.faq-item');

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

      // Items animation
      if (items) {
        items.forEach((item, i) => {
          gsap.fromTo(item,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: i * 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const faqs = [
    {
      question: 'Is this a chatbot?',
      answer: 'No. Our AI executives are autonomous agents that perform tasks, not just answer questions. They integrate with your tools, process data, and deliver work products—not just conversation.',
    },
    {
      question: 'How long does it take to deploy?',
      answer: 'Most teams are up and running within 2-4 weeks. We start with a discovery phase to understand your workflows, then design and deploy agents tailored to your specific needs.',
    },
    {
      question: 'What tools do you integrate with?',
      answer: 'We integrate with major business tools including QuickBooks, Xero, Salesforce, HubSpot, Google Workspace, Slack, Notion, and many more. Custom integrations are available for Enterprise plans.',
    },
    {
      question: 'Who owns the data?',
      answer: 'You own all your data. We operate under strict data protection policies and can sign NDAs. Your data is never used to train general AI models.',
    },
    {
      question: 'What if we need human support?',
      answer: 'Every plan includes human oversight. Growth and Enterprise plans include dedicated support channels. We believe in human-AI collaboration, not replacement.',
    },
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="section-flowing bg-primary-dark z-[100] py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="text-center max-w-[760px] mx-auto mb-12">
        <span className="font-mono-label text-cream-muted mb-4 block">
          FAQ
        </span>
        <h2 className="font-heading text-h2 font-semibold text-cream">
          Questions founders actually ask.
        </h2>
      </div>

      {/* Accordion */}
      <div
        ref={accordionRef}
        className="max-w-[860px] mx-auto"
      >
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="faq-item border-b border-white/10"
          >
            <button
              onClick={() => toggleItem(i)}
              className="w-full py-5 flex items-center justify-between text-left group"
            >
              <span className="font-heading text-lg font-medium text-cream group-hover:text-indigo transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-cream-muted transition-transform duration-300 ${
                  openIndex === i ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === i ? 'max-h-48 pb-5' : 'max-h-0'
              }`}
            >
              <p className="text-cream-muted text-body">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
