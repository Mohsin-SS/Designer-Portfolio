import Button from './components/Button';
import TestimonialSection from './components/TestimonialSection';
import PricingSection from './components/PricingSection';
import TestimonialCarousel from './components/TestimonialCarousel';
import ProjectsSection from './components/ProjectsSection';
import PartnerSection from './components/PartnerSection';
import Footer from './components/Footer';
import CopyrightBar from './components/CopyrightBar';
import BottomNav from './components/BottomNav';
import { marqueeImages } from './data';
import { useInViewAnimation } from './hooks/useInViewAnimation';

function Hero() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  const anim = (base: string, delay: string) => ({
    className: `${base} ${inView ? 'animate-fade-in-up' : 'opacity-0'}`,
    style: { animationDelay: delay },
  });

  return (
    <section
      ref={ref}
      className="max-w-[440px] mx-auto px-6 pt-12 md:pt-16 flex flex-col items-center text-center"
    >
      {/* Logo */}
      <h1
        {...anim(
          'font-serif text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-[#051A24] tracking-tight mb-4',
          '0.1s',
        )}
      >
        Viktor Oddy
      </h1>

      {/* Tagline */}
      <p {...anim('font-mono text-xs md:text-sm text-[#051A24] mb-2', '0.2s')}>
        The creative studio of Viktor Oddy
      </p>

      {/* Main heading */}
      <h2
        {...anim(
          'text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight whitespace-nowrap',
          '0.3s',
        )}
      >
        Build the <span className="font-serif">next wave,</span>
        <br />
        the <span className="font-serif">bold way.</span>
      </h2>

      {/* Description */}
      <div
        {...anim(
          'flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed mt-5 md:mt-6',
          '0.4s',
        )}
      >
        <p>
          I spent seven years at Apple crafting products used by over a billion
          people. I founded Vortex Studio to bring that same level of thinking
          to innovators shaping what comes next.
        </p>
        <p>
          The studio is deliberately small. I guide the creative vision on every
          project, backed by a veteran design crew that moves fast without
          cutting corners.
        </p>
        <p>Projects start at $5,000 per month.</p>
      </div>

      {/* Buttons */}
      <div
        {...anim(
          'flex flex-col sm:flex-row gap-3 md:gap-4 mt-5 md:mt-6',
          '0.5s',
        )}
      >
        <Button variant="primary" href="https://halaskastudio.com/./book">
          Start a chat
        </Button>
        <Button variant="secondary" href="#work">
          View projects
        </Button>
      </div>
    </section>
  );
}

function Marquee() {
  // Duplicate the 8 images to 16 so the -50% translate loops seamlessly.
  const images = [...marqueeImages, ...marqueeImages];

  return (
    <div className="w-full mt-16 md:mt-20 mb-16 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            aria-hidden="true"
            className="h-[280px] md:h-[500px] object-cover mx-3 rounded-2xl shadow-lg"
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Hero />
      <Marquee />
      <TestimonialSection />
      <PricingSection />
      <TestimonialCarousel />
      <div id="work">
        <ProjectsSection />
      </div>
      <PartnerSection />
      <Footer />
      <CopyrightBar />

      {/* Spacer so the fixed bottom nav never overlaps the copyright bar */}
      <div className="h-24" />

      <BottomNav />
    </div>
  );
}
