export const person = {
  name: 'Suraj Singh',
  role: 'Software Engineer & Product Builder',
  intro:
    'Building software for environments where privacy, reliability and offline operation matter.',
  contact: 'Open to conversations about software engineering, product development and technical challenges.',
  experience: {
    employer: 'JPMorgan Chase',
    previousRole: 'Software Engineer',
    roles: [
      { title: 'Software Engineer I', start: '2024-01', end: '2025-04' },
      { title: 'Software Engineering Intern', start: '2023-05', end: '2023-07' },
    ],
  },
  about: [
    'I build tools for private photo review, Android file recovery and mapping beyond network coverage.',
    'From product design and architecture through implementation review, testing and release, I focus on how software handles interruptions.',
  ],
  github: 'https://github.com/suraj-singh12',
  resume: 'https://drive.google.com/file/d/1eCiCNGHtatlBOFB6V7eOePNzCRSHa6ui/view',
  linkedin: 'https://www.linkedin.com/in/suraj-singh-5092/',
};

export const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;
export const local = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const study = (slug: string) => local('work/' + slug + '/');
export const number = (index: number) => String(index + 1).padStart(2, '0');
