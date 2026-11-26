export const defaultAbout = {
  intro:
    'I’m Nmesoma, the creator behind MESOVERSE — a personal creative space where I explore ideas, design, technology, and storytelling.',
  bio: [
    'I’m an AI content creator, WordPress designer, and aspiring web developer who enjoys bringing ideas to life through digital experiences.',
    'I’m currently studying Computer Science at Miva Open University, where I’m building my foundation while learning through hands-on projects and creative experiments.',
    'MESOVERSE is where I document my growth, share what I’m making, and keep exploring the connection between creativity and technology.',
  ],
  interests: ['AI content creation', 'WordPress website design', 'Web development', 'Creative storytelling'],
  skills: [
    { label: 'AI Content Creation', level: 'Growing practice' },
    { label: 'WordPress & Elementor', level: 'Design experience' },
    { label: 'HTML, CSS & JavaScript', level: 'Developing skill' },
    { label: 'Computer Science Studies', level: 'In progress' },
  ],
  portrait: '/images/personal/about-placeholder.svg',
};

export const defaultProjects = [
  {
    id: 'school-portfolio',
    title: 'School Portfolio Project',
    slug: 'school-portfolio-project',
    category: 'Web Development',
    shortDescription:
      'My real school portfolio project built with HTML, CSS, and JavaScript. Add the final project details and live link from the dashboard when ready.',
    fullDescription:
      'This featured project represents my first real school portfolio website, built using HTML, CSS, and JavaScript and deployed on Netlify. I’m keeping this entry ready for the actual project information, screenshots, and live link so it can be showcased accurately.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed',
    liveUrl: '',
    githubUrl: '',
    featured: true,
    published: true,
    imagePath: '/images/projects/project-placeholder.svg',
    galleryPaths: [],
    createdAt: '2026-01-01',
  },
];

export const defaultJournalPosts = [
  {
    id: 'welcome-to-mesoverse',
    title: 'Welcome to Inside MESOVERSE',
    slug: 'welcome-to-inside-mesoverse',
    caption: 'A visual journal for creations, learning, and experiments.',
    description:
      'This space is where I’ll share AI creations, web design progress, learning moments, and new experiments as MESOVERSE grows.',
    category: 'New Experiments',
    imagePath: '/images/journal/journal-placeholder.svg',
    externalUrl: '',
    embedUrl: '',
    postDate: '2026-11-25',
    published: true,
  },
];

export const defaultBuildingItems = [
  {
    id: 'building-mesoverse',
    title: 'Building MESOVERSE',
    description:
      'Designing and developing this personal creative website as a space to share my work, learning journey, and future projects.',
    imagePath: '/images/creative/creative-placeholder.svg',
    status: 'In Progress',
    category: 'Web Development',
    projectDate: '2026-11-25',
    published: true,
  },
];

export const defaultJourneyMilestones = [
  {
    id: 'journey-wordpress',
    title: 'Exploring WordPress and Website Design',
    description: 'Learning how visual design, layout, and structure come together in websites.',
    milestoneDate: '',
    sortOrder: 1,
    published: true,
  },
  {
    id: 'journey-cs',
    title: 'Beginning My Computer Science Journey',
    description: 'Studying Computer Science at Miva Open University and building my technical foundation.',
    milestoneDate: '',
    sortOrder: 2,
    published: true,
  },
  {
    id: 'journey-ai',
    title: 'Exploring AI Content Creation',
    description: 'Experimenting with AI tools to create visual stories, characters, and creative concepts.',
    milestoneDate: '',
    sortOrder: 3,
    published: true,
  },
  {
    id: 'journey-webdev',
    title: 'Learning Web Development',
    description: 'Practicing HTML, CSS, JavaScript, and modern web development through hands-on projects.',
    milestoneDate: '',
    sortOrder: 4,
    published: true,
  },
  {
    id: 'journey-mesoverse',
    title: 'Creating MESOVERSE',
    description: 'Bringing my creative identity, projects, and learning journey together in one personal digital space.',
    milestoneDate: '',
    sortOrder: 5,
    published: true,
  },
];
