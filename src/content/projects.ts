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
  decision: { question: string; answer: string };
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
      'A desktop tool for reviewing sensitive photos offline. Face matching helps narrow the search, and the reviewer makes the final call.',
    decision: {
      question: 'Can the photos stay here?',
      answer:
        'Before choosing a model, I ask who can see the pictures. Keeping the review on one computer means working within its limits, but the collection can stay with its owner.',
    },
    lead: 'Offline face matching for people who need to review photographs without sending them away.',
    role: 'I define what stays on the computer, weigh architecture choices and review the interface language that explains a possible match.',
    previewAlt: 'SentriFace Edge. An illustrated face formed from points on a dark background.',
    image: vision,
    art: 'vision',
    caption: 'Concept illustration · Synthetic face',
    url: 'https://sentriface.in/',
    action: 'Visit SentriFace',
    outcome: {
      title: 'Preparing for desktop release',
      detail:
        'My work also covers installation, licensing, documentation and release qualification. Before release, I want a reviewer to be able to tell where the photos will stay before opening a collection.',
      limits:
        'Edge is in development. The public site says “Coming soon.” The illustration above is conceptual.',
    },
  },
  {
    slug: 'android-rescue',
    name: 'Android Rescue',
    category: 'File recovery',
    platform: 'macOS & Android',
    status: 'Released · Local 3.1.0',
    summary:
      'Recover files from an authorized Android phone to a Mac over USB or local Wi‑Fi. Send folders back without overwriting existing files.',
    decision: {
      question: 'What if the cable slips out?',
      answer:
        'After a disconnect, the first thing I want to know is what made it across. A local transfer record lets me show which files are safe to skip and which still need attention.',
    },
    lead: 'When a phone starts failing, a progress bar tells you very little. Which files actually made it to your Mac?',
    role: 'I shape the transfer workflow, review AI-assisted implementation and test how the interface handles a disconnect. I also manage release checks and packaging.',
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
        'The published release record confirms that the Mac app and portable archive passed qualification checks. Both are unsigned and unnotarized. They require macOS 13 or later, Python and Android Platform-Tools.',
      limits:
        'Physical reconnect and clean-install checks remain open. Rescue Remote is a separate experimental prototype.',
    },
  },
  {
    slug: 'gnss-command',
    name: 'GNSS Android & Command',
    category: 'Offline mapping',
    platform: 'Android & desktop',
    status: 'Software-qualified pre-release · 2.0.0',
    summary:
      'Android phones record positions out of Wi‑Fi range and sync to a laptop with saved maps when they reconnect. Field testing on physical devices is still pending.',
    decision: {
      question: 'How old is that dot on the map?',
      answer:
        'A dot can look current long after a phone goes quiet. I keep the last known position visible, mark it as old and leave the gap out of the distance travelled.',
    },
    lead: 'A phone can still get a satellite fix beyond Wi-Fi range. What should a coordinator see on the laptop while the team is out of contact?',
    role: 'I work across Android and Command. I define when a position counts as delivered, review the mapping interface and plan acceptance checks for gaps in coverage.',
    previewAlt: 'GNSS Android & Command. A fictional route across a contour map.',
    image: terrain,
    art: 'terrain',
    caption: 'Illustration · Fictional route',
    url: person.github + '/gnss-android-tracking',
    action: 'View on GitHub',
    release: 'v2.0.0',
    outcome: {
      title: 'What 2.0.0 verifies',
      detail:
        'The software-qualified pre-release includes a debug Android APK and unsigned Command builds for macOS, Windows and Linux. The desktop builds passed automated smoke tests. The public demonstration uses an emulator and simulated positions.',
      limits:
        'Field acceptance is open. Long offline periods, phone power management, live map downloads and SOS audio still need physical checks.',
    },
  },
];

export function projectFor(slug: string): Project {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) throw new Error('Missing case study for ' + slug);
  return project;
}
