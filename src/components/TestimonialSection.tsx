import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const PARALLAX_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85';

const companies = [
  { name: 'Apple', width: 80 },
  { name: 'IDEO', width: 83 },
  { name: 'Polygon', width: 110 },
];

export default function TestimonialSection() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  // Parallax: track the image's position relative to the viewport and shift it
  // up to 200px based on how far it has scrolled through the viewport.
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);
  const [visible, setVisible] = useState(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const node = imageWrapRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(node);

    const update = () => {
      frame.current = null;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // progress: 0 when the element enters the bottom, 1 when it leaves the top
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.min(Math.max(progress, 0), 1);
      setOffset((clamped - 0.5) * 200);
    };

    const onScroll = () => {
      if (frame.current == null) {
        frame.current = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame.current != null) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <section ref={ref} className="py-12 px-6">
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
        <Quote
          className={`w-6 h-6 text-slate-900 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.1s' }}
        />

        <blockquote
          className={`mt-6 text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] tracking-tight text-[#0D212C] ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.2s' }}
        >
          I left <span className="font-serif">Apple</span> to build the studio I
          always wanted to work with
        </blockquote>

        <p
          className={`mt-6 italic text-sm text-[#273C46] ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          Viktor Oddy
        </p>

        <div
          className={`mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.4s' }}
        >
          {companies.map((company) => (
            <span
              key={company.name}
              className="font-medium text-slate-900"
              style={{ width: company.width, fontSize: 24 }}
            >
              {company.name}
            </span>
          ))}
        </div>

        <div
          ref={imageWrapRef}
          className={`mt-12 w-full flex justify-center overflow-hidden ${
            inView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '0.5s' }}
        >
          <img
            src={PARALLAX_IMAGE}
            alt="Chris Halaska"
            className="w-full max-w-xs rounded-2xl shadow-lg object-cover"
            style={{
              transform: visible ? `translateY(${offset}px)` : undefined,
              willChange: 'transform',
            }}
          />
        </div>
      </div>
    </section>
  );
}
