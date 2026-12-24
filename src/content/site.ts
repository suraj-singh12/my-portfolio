export const person = {
  name: 'Suraj Singh',
  role: 'Software Engineer & Product Builder',
  intro:
    'I build desktop software, Android apps and computer vision tools with a focus on reliability, privacy and offline use.',
  contact: 'If you’re hiring or have a project in mind, tell me about the problem you’re working on. You can reach me on LinkedIn.',
  experience: {
    employer: 'JPMorgan Chase',
    previousRole: 'Software Engineer',
    roles: [
      { title: 'Software Engineer I', start: '2024-01', end: '2025-04' },
      { title: 'Software Engineering Intern', start: '2023-05', end: '2023-07' },
    ],
  },
  about: [
    'I build open-source tools and independent products. I start with the moments where people need to trust the software, like deciding whether a photo is a match or whether it’s safe to unplug a phone.',
    'I define the requirements, design the interface and architecture, and review the implementation. For Android Rescue, I also tested interrupted transfers in a simulator and shipped the Mac app and portable archive.',
  ],
  github: 'https://github.com/suraj-singh12',
  linkedin: 'https://www.linkedin.com/in/suraj-singh-5092/',
};

export const local = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const study = (slug: string) => local('work/' + slug + '/');
export const number = (index: number) => String(index + 1).padStart(2, '0');
