import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  target?: string;
  className?: string;
}

/**
 * The critical multi-layered box shadows that give the buttons their soft,
 * floating feel. The primary shadow includes an inset white highlight.
 */
const PRIMARY_SHADOW =
  'shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_4px_0_rgba(5,26,36,0.09),0_9px_6px_0_rgba(5,26,36,0.05),0_17px_7px_0_rgba(5,26,36,0.01),0_26px_7px_0_rgba(5,26,36,0),inset_0_2px_8px_0_rgba(255,255,255,0.5)]';

const SECONDARY_SHADOW =
  'shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.08)]';

const variantClasses: Record<ButtonVariant, string> = {
  primary: `bg-[#051A24] text-white ${PRIMARY_SHADOW}`,
  secondary: `bg-white text-[#051A24] ${SECONDARY_SHADOW}`,
  tertiary: `bg-white text-[#051A24] ${PRIMARY_SHADOW} ${SECONDARY_SHADOW}`,
};

export default function Button({
  children,
  variant = 'primary',
  href,
  target,
  className = '',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm md:text-base font-medium transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer';

  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}
