import type { ImageMetadata } from 'astro';
import vision from '../assets/vision.png';
import rescue from '../assets/rescue.webp';
import terrain from '../assets/terrain.svg';
import { person } from './site';

export interface Project {
  slug: string;
  name: string;
  category: string;
  platform: string;
  status: string;
  summary: string;
  decision: { title: string; detail: string };
  lead: string;
  role: string;
  image: ImageMetadata;
  caption: string;
  art: 'vision' | 'transfer' | 'terrain';
  url: string;
  action: string;
  release?: string;
  outcome: { title: string; detail: string; limits: string };
  previewAlt: string;
}

export const projects: Project[] = [
  {
    slug: 'sentriface-edge',
    name: 'SentriFace Edge',
    category: 'Edge AI',
    platform: 'Desktop software',
    status: 'In development',
    summary:
      'Offline facial recognition helps reviewers build searchable records of people, events and connections from photos.',
    decision: {
      title: 'Intelligence at the edge',
      detail:
        'Face matching runs on the workstation. Browsing takes priority so reviewers can inspect photos while the search continues.',
    },
    lead: 'Turn photographic evidence into searchable records of people, events and connections. Review face matches entirely offline.',
    role: 'Product design, system architecture, local AI integration, secure data management, implementation review and release engineering.',
    previewAlt: 'SentriFace Edge, in development. A synthetic face drawn in points.',
    image: vision,
    art: 'vision',
    caption: 'Concept illustration · Synthetic face',
    url: 'https://sentriface.in/',
    action: 'Visit SentriFace',
    outcome: {
      title: 'Release engineering',
      detail:
        'The release process covers Windows packaging, automated tests, security checks, deployment automation and documentation.',
      limits:
        'Edge remains in development as security, reliability and compatibility tests continue.',
    },
  },
  {
    slug: 'android-rescue',
    name: 'Android Rescue',
    category: 'Device recovery',
    platform: 'macOS & Android',
    status: 'Released · Local 3.1.0',
    summary:
      'Recover accessible files from authorized Android devices on macOS. Verify each copy and retry interrupted transfers.',
    decision: {
      title: 'Recovery without repetition',
      detail:
        'After a disconnect, file receipts let Rescue skip verified copies and offer only unfinished files for retry.',
    },
    lead: 'Copy files from an authorized Android device to a Mac. Verify what arrived and retry interrupted transfers.',
    role: 'Product architecture, recovery and transfer design, implementation review, simulator testing and macOS release preparation.',
    previewAlt: 'Android Rescue. The Local workspace with a simulated phone connected to a Mac.',
    image: rescue,
    art: 'transfer',
    caption: 'Android Rescue Local 3.1.0 · Simulated phone and synthetic files',
    url: person.github + '/android-rescue-bridge',
    action: 'View on GitHub',
    release: 'v3.1.0',
    outcome: {
      title: 'Android Rescue Local 3.1.0',
      detail:
        'The Mac app and portable archive passed software qualification. Both require macOS 13 or later, Python and Android Platform-Tools. Neither is signed or notarized.',
      limits:
        'Tests for reconnecting a physical phone and installing on a clean Mac are pending. Rescue Remote is a separate prototype.',
    },
  },
  {
    slug: 'gnss-command',
    name: 'GNSS Android & Command',
    category: 'Offline positioning',
    platform: 'Android & Desktop',
    status: 'Software-qualified pre-release · 2.0.0',
    summary:
      'Android phones record positions offline and sync them to a shared desktop map over local Wi-Fi.',
    decision: {
      title: 'Trustworthy position records',
      detail:
        'Each position shows its age and delivery status. Distance calculations exclude gaps between readings.',
    },
    lead: 'Record routes beyond network coverage. Command maps each team member’s last known position when Android devices reconnect.',
    role: 'Product architecture, position sync and delivery design, map interface review and qualification planning.',
    previewAlt: 'GNSS Android & Command, a software-qualified pre-release. A fictional route crosses a contour map.',
    image: terrain,
    art: 'terrain',
    caption: 'Illustration · Fictional route',
    url: person.github + '/gnss-android-tracking',
    action: 'View on GitHub',
    release: 'v2.0.0',
    outcome: {
      title: 'Version 2.0.0 pre-release',
      detail:
        'A debug Android APK ships alongside unsigned Command builds for macOS, Windows and Linux. Desktop builds passed automated smoke tests. The emulator demo uses simulated positions.',
      limits:
        'Field tests on physical devices are pending for extended offline use, phone power management, live map downloads and SOS audio.',
    },
  },
];

export function projectFor(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error('Missing case study for ' + slug);
  return project;
}
