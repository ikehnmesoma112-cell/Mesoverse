export const siteConfig = {
  brand: {
    name: 'MESOVERSE',
    ownerName: 'Nmesoma',
    tagline: 'My Universe of Creativity, Technology & Imagination.',
    supportingStatement:
      'A space where creativity meets technology, ideas become experiences, and every new project tells a story.',
    intro:
      'I’m Nmesoma — an AI content creator, WordPress designer, and aspiring web developer studying Computer Science at Miva Open University. MESOVERSE is my personal creative space for learning, building, and sharing what I create along the way.',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'My Universe', path: '/my-universe' },
    { label: 'Projects', path: '/projects' },
    { label: 'Inside MESOVERSE', path: '/inside-mesoverse' },
    { label: 'Contact', path: '/contact' },
  ],
  socialLinks: {
    whatsapp: 'https://wa.me/2349123869515',
    facebook: '',
    youtube: '',
    tiktok: '',
    github: '',
    linkedin: '',
    email: '',
  },
  contact: {
    recipientEmail: '',
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mzeroava',
  },
  images: {
    heroPortrait: '/images/personal/hero-placeholder.svg',
    aboutPortrait: '/images/personal/about-placeholder.svg',
  },
};

export const journalCategories = [
  'AI Creations',
  'YouTube Updates',
  'Web Design',
  'My Learning Journey',
  'Personal Moments',
  'New Experiments',
];

export const projectStatuses = ['Completed', 'In progress', 'Experiment', 'Coming soon'];
export const buildingStatuses = ['In Progress', 'Experiment', 'Coming Soon'];
