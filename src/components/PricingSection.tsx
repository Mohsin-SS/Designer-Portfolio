import Button from './Button';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const BOOK_LINK = 'https://halaskastudio.com/./book';

export default function PricingSection() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-12 px-6">
      <div className="md:max-w-4xl md:ml-auto md:flex md:justify-end">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Card 1 — Dark */}
          <div
            className={`rounded-[40px] pl-10 pr-10 md:pr-24 pt-3 pb-10 bg-[#051A24] shadow-[inset_0_2px_8px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(5,26,36,0.25)] ${
              inView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.1s' }}
          >
            <h3 className="text-[22px] font-medium text-[#F6FCFF] mt-8">
              Monthly Partnership
            </h3>
            <p className="mt-4 text-sm text-[#E0EBF0] leading-relaxed">
              A dedicated creative design team.
              <br />
              You work directly with Viktor.
            </p>

            <div className="mt-8">
              <div className="text-2xl text-[#F6FCFF]">$5,000</div>
              <div className="text-sm text-[#E0EBF0] mt-1">Monthly</div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button variant="primary" href={BOOK_LINK}>
                Start a chat
              </Button>
              <Button variant="secondary" href={BOOK_LINK}>
                How it works
              </Button>
            </div>
          </div>

          {/* Card 2 — Light */}
          <div
            className={`rounded-[40px] pl-10 pr-10 md:pr-24 pt-3 pb-10 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${
              inView ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            <h3 className="text-[22px] font-medium text-[#0D212C] mt-8">
              Custom Project
            </h3>
            <p className="mt-4 text-sm text-[#051A24] leading-relaxed">
              Fixed scope, fixed timeline.
              <br />
              Same team, same standards.
            </p>

            <div className="mt-8">
              <div className="text-2xl text-[#0D212C]">$5,000</div>
              <div className="text-sm text-[#273C46] mt-1">Minimum</div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button variant="tertiary" href={BOOK_LINK}>
                Start a chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
