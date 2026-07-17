/**
 * Shared data used across sections: the marquee GIF strip and the testimonial
 * carousel content.
 */

export const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif',
  'https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'With very little guidance the team delivered designs that were consistently spot on. They understood our product better than we did and shipped work that moved the needle.',
    name: 'Marcus Anderson',
    role: 'CEO',
    company: 'Data.storage',
    avatar:
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    quote:
      'Viktor led the creation of our best fundraising deck to date! The story, the craft, and the polish were all there. We closed the round faster than we imagined.',
    name: 'alexwu',
    role: 'Founder',
    company: 'Nexgate',
    avatar:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    quote:
      'Working with Viktor transformed our product vision into something we are genuinely proud of. Every detail was considered and every deadline was met.',
    name: 'James Mitchell',
    role: 'VP Product',
    company: 'LaunchPad',
    avatar:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    quote:
      'The design quality exceeded our expectations at every turn. This is the kind of partner you keep for the long haul — fast, thoughtful, and relentlessly high standard.',
    name: 'Rachel Foster',
    role: 'Co-founder',
    company: 'Nexus Labs',
    avatar:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
  {
    quote:
      'Incredible work from start to finish. The team operated like an extension of our own, and the results speak for themselves across every screen we ship.',
    name: 'David Zhang',
    role: 'Head of Design',
    company: 'Paradigm Labs',
    avatar:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2',
  },
];

export interface Project {
  name: string;
  description: string;
  image: string;
}

export const projects: Project[] = [
  {
    name: 'evr',
    description: 'From idea to millions raised for a web3 AI product',
    image:
      'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  },
  {
    name: 'Automation Machines',
    description: 'Streamlining industrial automation processes',
    image:
      'https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif',
  },
  {
    name: 'xPortfolio',
    description: 'Modern portfolio management platform',
    image:
      'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  },
];
