import { useCallback, useRef, useState } from 'react';
import Button from './Button';
import { marqueeImages } from '../data';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Trail {
  id: number;
  x: number;
  y: number;
  src: string;
  rotation: number;
}

const SPAWN_INTERVAL = 80; // minimum ms between spawns
const LIFETIME = 1000; // ms before a thumbnail is removed

export default function PartnerSection() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [trails, setTrails] = useState<Trail[]>([]);
  const lastSpawn = useRef(0);
  const idCounter = useRef(0);
  const imgCounter = useRef(0);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const now = performance.now();
    if (now - lastSpawn.current < SPAWN_INTERVAL) return;
    lastSpawn.current = now;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const id = idCounter.current++;
    const src = marqueeImages[imgCounter.current++ % marqueeImages.length];
    const rotation = Math.random() * 20 - 10; // -10 to +10 deg

    const trail: Trail = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      src,
      rotation,
    };

    setTrails((prev) => [...prev, trail]);

    // Clean up after the fade-out completes.
    window.setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id));
    }, LIFETIME);
  }, []);

  return (
    <section ref={ref} className="py-12 px-6">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className={`relative overflow-hidden max-w-7xl mx-auto py-48 rounded-[40px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.08)] ${
          inView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        {/* Mouse-trail thumbnails */}
        {trails.map((t) => (
          <img
            key={t.id}
            src={t.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute w-32 h-32 object-cover rounded-2xl shadow-lg partner-trail"
            style={{
              left: t.x,
              top: t.y,
              transform: `translate(-50%, -50%) rotate(${t.rotation}deg)`,
            }}
          />
        ))}

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="font-serif text-[48px] md:text-[64px] lg:text-[80px] text-[#0D212C] mb-12">
            Partner with us
          </h2>
          <Button variant="primary" href="https://halaskastudio.com/./book">
            <img
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
              alt=""
              aria-hidden="true"
              className="w-10 h-10 rounded-full object-cover -ml-3"
            />
            Start chat with Viktor
          </Button>
        </div>
      </div>
    </section>
  );
}
