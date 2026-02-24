import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(formRef.current,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your interest! We will get back to you within 24 hours.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      className="section-flowing bg-navy-light z-[110] py-[12vh] px-[6vw]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Content */}
        <div ref={leftRef} className="flex flex-col justify-center">
          <h2 className="font-heading text-h2 font-semibold text-cream mb-6">
            Ready to build your AI executive team?
          </h2>
          <p className="text-body text-cream-muted mb-10">
            Tell us what you're solving. We'll reply with a plan in 24 hours.
          </p>

          {/* Contact Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-indigo" />
              </div>
              <span className="text-cream">ttaiclaw@gmail.com</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-indigo" />
              </div>
              <span className="text-cream-muted">Based in Montreal. Serving Canadian and US businesses.</span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div
          ref={formRef}
          className="p-7 rounded-card bg-black/20 border border-white/10"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-cream-muted mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-cream placeholder-cream-muted/50 focus:outline-none focus:border-indigo transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-cream-muted mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-cream placeholder-cream-muted/50 focus:outline-none focus:border-indigo transition-colors"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm text-cream-muted mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-cream placeholder-cream-muted/50 focus:outline-none focus:border-indigo transition-colors"
                placeholder="Your company"
              />
            </div>
            <div>
              <label className="block text-sm text-cream-muted mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-cream placeholder-cream-muted/50 focus:outline-none focus:border-indigo transition-colors resize-none"
                placeholder="Tell us about your challenges..."
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-indigo text-cream font-medium rounded-button hover:bg-indigo/90 transition-colors"
            >
              <Send className="w-4 h-4" />
              Request a proposal
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-heading text-lg font-semibold text-cream">
            AI Executive Team
          </span>
          <span className="text-sm text-cream-muted">
            © AI Executive Team. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
}
