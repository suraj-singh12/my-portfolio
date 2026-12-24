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
    category: 'Computer vision',
    platform: 'Desktop',
    status: 'In development',
    summary:
      'Find a person in a photo collection without uploading the pictures. Edge suggests possible matches on the desktop and leaves the decision to the reviewer.',
    decision: {
      title: 'Keep photos local',
      detail:
        'Running face matching locally keeps photos off a server. The trade-off is that browsing and search share one computer, so I prioritize keeping the interface responsive.',
    },
    lead: 'I’m building an offline desktop app that helps reviewers find photos of a person without uploading the collection.',
    role: 'I design the architecture and review interface around two requirements. Sensitive photos stay on the device, and a person makes the final identification.',
    previewAlt: 'SentriFace Edge. An illustrated face formed from points on a dark background.',
    image: vision,
    art: 'vision',
    caption: 'Concept illustration · Synthetic face',
    url: 'https://sentriface.in/',
    action: 'Visit SentriFace',
    outcome: {
      title: 'Preparing for a desktop release',
      detail:
        'I plan how to qualify a build for release, with tests for setup, secure local data handling and offline review. I also work on deployment automation and documentation.',
      limits:
        'Edge is in development. The illustrations show the proposed workflow.',
    },
  },
  {
    slug: 'android-rescue',
    name: 'Android Rescue',
    category: 'File recovery',
    platform: 'macOS & Android',
    status: 'Released · Local 3.1.0',
    summary:
      'Copy files from an authorized Android phone to a Mac, check what arrived and retry interrupted transfers over USB or local Wi-Fi.',
    decision: {
      title: 'Retry only what’s left',
      detail:
        'I designed retries around a receipt for each file. If the connection drops, Rescue can check what arrived and skip files that are already complete.',
    },
    lead: 'Rescue shows you which files made it from your Android phone to your Mac, even if the connection drops.',
    role: 'I designed how people select files and resume transfers. I reviewed the implementation, tested disconnects in the simulator and packaged the macOS release.',
    previewAlt: 'Android Rescue. The Local workspace with a simulated phone connected to a Mac.',
    image: rescue,
    art: 'transfer',
    caption: 'Android Rescue Local 3.1.0 · Simulated phone and synthetic data',
    url: person.github + '/android-rescue-bridge',
    action: 'View on GitHub',
    release: 'v3.1.0',
    outcome: {
      title: 'Android Rescue Local 3.1.0',
      detail:
        'The Mac app and portable archive passed software qualification. Both require macOS 13 or later, Python and Android Platform-Tools. Neither package is signed or notarized.',
      limits:
        'I still need to test reconnection with a physical phone and installation on a clean Mac. The Android Rescue Bridge project also includes Rescue Remote, a separate remote-access prototype.',
    },
  },
  {
    slug: 'gnss-command',
    name: 'GNSS Android & Command',
    category: 'Offline mapping',
    platform: 'Android & desktop',
    status: 'Software-qualified pre-release · 2.0.0',
    summary:
      'Android phones record positions offline and sync them to a laptop on local Wi-Fi. A shared map shows where each teammate was last seen and when.',
    decision: {
      title: 'Flag stale positions',
      detail:
        'I show the age of each phone’s last known position on the map. If two readings are too far apart in time, I leave the gap out of the distance travelled.',
    },
    lead: 'Teams can record routes beyond Wi-Fi range and bring them together on a laptop with offline maps.',
    role: 'I defined how the phone and laptop confirm delivery of each position. I also review the map interface and plan field tests for gaps in coverage.',
    previewAlt: 'GNSS Android & Command. A fictional route across a contour map.',
    image: terrain,
    art: 'terrain',
    caption: 'Illustration · Fictional route',
    url: person.github + '/gnss-android-tracking',
    action: 'View on GitHub',
    release: 'v2.0.0',
    outcome: {
      title: 'Version 2.0.0 pre-release',
      detail:
        'Version 2.0.0 includes a debug Android APK and unsigned Command builds for macOS, Windows and Linux. The desktop apps passed automated smoke tests. The demo uses simulated positions on an emulator.',
      limits:
        'Field acceptance on physical devices is pending. I still need to test long periods offline, phone power management, live map downloads and SOS audio.',
    },
  },
];

export function projectFor(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error('Missing case study for ' + slug);
  return project;
}
