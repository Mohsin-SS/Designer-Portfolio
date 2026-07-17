import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const linkClass =
  'text-base text-[#051A24] hover:opacity-70 transition-opacity';

export default function Footer() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  return (
    <footer
      ref={ref}
      className={`w-full px-6 py-12 ${
        inView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-10">
        <Button variant="primary" href="https://halaskastudio.com/./book">
          Start a chat
        </Button>

        <div className="flex items-start gap-4">
          <ArrowUpRight className="w-6 h-6 text-[#051A24] shrink-0" />
          <div className="flex gap-16">
            <nav className="flex flex-col gap-3">
              <a href="#services" className={linkClass}>
                Services
              </a>
              <a href="#work" className={linkClass}>
                Work
              </a>
              <a href="#about" className={linkClass}>
                About
              </a>
            </nav>
            <nav className="flex flex-col gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                x.com
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
