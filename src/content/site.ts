export const person = {
  name: 'Suraj Singh',
  role: 'Product Builder & Systems Engineer',
  intro:
    'I design, build and ship software for when networks drop, devices fail or data needs to stay private.',
  github: 'https://github.com/suraj-singh12',
  // Leave optional channels empty until the owner approves them.
  linkedin: '',
  email: '',
};

export const local = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const study = (slug: string) => local('work/' + slug + '/');
export const number = (index: number) => String(index + 1).padStart(2, '0');
