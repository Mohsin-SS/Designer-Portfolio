import { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { testimonials } from '../data';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const GAP = 24; // gap-6 (card width is set via the --card-w CSS var in index.css)
const AUTO_INTERVAL = 3000;

// Triple the list so we can loop infinitely without visible seams.
const tripled = [...testimonials, ...testimonials, ...testimonials];

function QuoteMark() {
  return (
    <svg
      width="40"
      height="32"
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#0D212C]/15"
      aria-hidden="true"
    >
      <path
        d="M0 32V19.2C0 13.9 1.2 9.4 3.6 5.8 6 2.1 9.7 0 14.6 0v6.4c-2.4 0-4.2 1-5.4 3-1.2 2-1.8 4.3-1.8 6.9h7.2V32H0zm24 0V19.2c0-5.3 1.2-9.8 3.6-13.4C30 2.1 33.7 0 38.6 0v6.4c-2.4 0-4.2 1-5.4 3-1.2 2-1.8 4.3-1.8 6.9H40V32H24z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function TestimonialCarousel() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  // Start in the middle copy so we can move in both directions.
  const [index, setIndex] = useState(testimonials.length);
  const [transition, setTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  const step = (dir: number) => {
    setTransition(true);
    setIndex((i) => i + dir);
  };

  // Auto-advance.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => step(1), AUTO_INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  // When we drift past the boundaries, silently snap back into the middle copy.
  const handleTransitionEnd = () => {
    if (index >= testimonials.length * 2) {
      setTransition(false);
      setIndex((i) => i - testimonials.length);
    } else if (index < testimonials.length) {
      setTransition(false);
      setIndex((i) => i + testimonials.length);
    }
  };

  // Re-enable the transition on the next frame after a silent snap-back.
  useEffect(() => {
    if (!transition) {
      const id = requestAnimationFrame(() => setTransition(true));
      return () => cancelAnimationFrame(id);
    }
  }, [transition]);

  return (
    <section ref={ref} className="py-20 overflow-hidden">
      {/* Header row */}
      <div
        className={`md:max-w-4xl md:ml-auto px-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 ${
          inView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '0.1s' }}
      >
        <h2 className="text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] tracking-tight text-[#0D212C]">
          What <span className="font-serif">builders</span> say
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-black text-black" />
            ))}
          </div>
          <span className="text-sm text-[#0D212C]">Clutch 5/5</span>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="mt-10 px-6 md:pl-0 md:max-w-none"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="overflow-hidden">
          <div
            className="flex carousel-track"
            style={{
              gap: `${GAP}px`,
              transform: `translateX(calc(-${index} * (var(--card-w) + ${GAP}px)))`,
              transition: transition
                ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                : 'none',
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {tripled.map((t, i) => (
              <article
                key={i}
                className="shrink-0 bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 flex flex-col"
                style={{ width: 'var(--card-w)' }}
              >
                <QuoteMark />
                <p className="mt-6 text-base text-[#0D212C] leading-relaxed flex-1">
                  {t.quote}
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm text-[#0D212C]">
                      {t.name}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-[#273C46]">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="md:max-w-4xl md:ml-auto mt-8 flex items-center gap-3">
          <button
            aria-label="Previous testimonial"
            onClick={() => step(-1)}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#0D212C]/5 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => step(1)}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 flex items-center justify-center text-[#0D212C] hover:bg-[#0D212C]/5 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
