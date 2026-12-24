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
      'A desktop app for reviewing sensitive photos offline. Face matching narrows the search while the reviewer decides which photos are relevant.',
    decision: {
      title: 'Keep photos local',
      detail:
        'I chose on-device review so a collection can stay on one computer. That means leaving enough computing power to browse photos while the search runs.',
    },
    lead: 'I’m building a way to find a person in a photo collection without uploading anyone’s pictures.',
    role: 'I set the requirements for offline review, evaluate desktop architecture options and design how the interface presents a possible match.',
    previewAlt: 'SentriFace Edge. An illustrated face formed from points on a dark background.',
    image: vision,
    art: 'vision',
    caption: 'Concept illustration · Synthetic face',
    url: 'https://sentriface.in/',
    action: 'Visit SentriFace',
    outcome: {
      title: 'Preparing Edge for desktop use',
      detail:
        'I’m working through installation, licensing, documentation and release checks. I want reviewers to know where their photos will stay before they open a collection.',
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
        'I designed the retry flow around a receipt for each file. After a disconnect, the app can check completed copies and restart only the files that need it.',
    },
    lead: 'Rescue shows you which files made it from your Android phone to your Mac, even if the connection drops.',
    role: 'I designed the transfer and retry flows, reviewed the implementation and tested disconnects in the simulator. I also managed release checks and packaging for macOS.',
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
        'Reconnecting a physical phone and installing on a clean Mac still need testing. Rescue Remote is a separate prototype.',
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
      title: 'Show the age of a fix',
      detail:
        'I keep the last known position on the map and flag it when it gets old. A gap in coverage never counts as straight-line travel.',
    },
    lead: 'Teams can record routes beyond Wi-Fi range and bring them together on a laptop with offline maps.',
    role: 'I defined how Android and Command confirm delivery of each position. I review the map interface and plan field tests for gaps in coverage.',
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
        'The software-qualified pre-release includes a debug Android APK and unsigned Command builds for macOS, Windows and Linux. The desktop builds passed automated smoke tests. The demo uses simulated positions on an emulator.',
      limits:
        'Field acceptance on physical devices is pending. Tests still need to cover long periods offline, phone power management, live map downloads and SOS audio.',
    },
  },
];

export function projectFor(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error('Missing case study for ' + slug);
  return project;
}
