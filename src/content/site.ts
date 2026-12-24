export const person = {
  name: 'Suraj Singh',
  role: 'Software Engineer & Product Builder',
  intro:
    'I build offline-first apps for desktop and Android. My work spans computer vision, file recovery and mapping for teams beyond Wi-Fi range.',
  github: 'https://github.com/suraj-singh12',
  linkedin: 'https://www.linkedin.com/in/suraj-singh-5092/',
};

export const local = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
export const study = (slug: string) => local('work/' + slug + '/');
export const number = (index: number) => String(index + 1).padStart(2, '0');
