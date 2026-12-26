import type { ImageMetadata } from 'astro';
import windowsVsUbuntu from '../assets/videos/windows-vs-ubuntu.jpg';
import domainController from '../assets/videos/domain-controller.jpg';
import terminalServer from '../assets/videos/terminal-server.jpg';
import sharepointSync from '../assets/videos/sharepoint-sync.jpg';

export interface Video {
  id: string; // the part after "watch?v=" in the YouTube address
  title: string;
  minutes: number;
  thumbnail: ImageMetadata;
  note?: string; // only shown on the first (large) video
}

// The first video is shown large. The rest are listed beside it.
export const videos: Video[] = [
  {
    id: 'eqqy70K-_gg',
    title: 'Windows vs Ubuntu: local users and groups commands',
    note: 'The same job on both systems, side by side.',
    minutes: 9,
    thumbnail: windowsVsUbuntu,
  },
  { id: 'MrkkHZqCpJE', title: 'Build a domain controller for your home lab', minutes: 13, thumbnail: domainController },
  { id: 'kZmeQgz3G_o', title: 'Build a Windows Server 2022 terminal server', minutes: 14, thumbnail: terminalServer },
  { id: 'O6of3Z3FgBw', title: 'Sync SharePoint to your computer', minutes: 3, thumbnail: sharepointSync },
];
