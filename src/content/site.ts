export const person = {
  name: 'Suraj Singh',
  role: 'Software Engineer & Product Builder',
  intro:
    'I build desktop software, Android apps and computer vision tools with a focus on reliability, privacy and offline use.',
  github: 'https://github.com/suraj-singh12',
  linkedin: 'https://www.linkedin.com/in/suraj-singh-5092/',
};

export const local = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const study = (slug: string) => local('work/' + slug + '/');
export const number = (index: number) => String(index + 1).padStart(2, '0');
