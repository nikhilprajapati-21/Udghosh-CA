export interface NavItem {
  label: string;
  href: string;
}

export interface Task {
  id: string;
  title: string;
  points: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  deadline: string;
  status: 'Available' | 'Pending Review' | 'Completed';
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  university: string;
  points: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export interface Perk {
  id: string;
  title: string;
  pointsRequired: number;
  category: string;
  description: string;
  unlocked: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#overview' },
  { label: 'Featured', href: '#featured' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' }
];

export const TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Host an on-campus Dev Workshop',
    points: 500,
    difficulty: 'Hard',
    category: 'Events',
    deadline: 'July 15, 2026',
    status: 'Available'
  },
  {
    id: 'task-2',
    title: 'Distribute official custom stickers & flyers',
    points: 150,
    difficulty: 'Easy',
    category: 'Marketing',
    deadline: 'July 20, 2026',
    status: 'Completed'
  },
  {
    id: 'task-3',
    title: 'Onboard 15 new student signups',
    points: 300,
    difficulty: 'Medium',
    category: 'Growth',
    deadline: 'July 22, 2026',
    status: 'Available'
  },
  {
    id: 'task-4',
    title: 'Post a dynamic thread on X or LinkedIn about our API',
    points: 200,
    difficulty: 'Medium',
    category: 'Social',
    deadline: 'July 25, 2026',
    status: 'Pending Review'
  },
  {
    id: 'task-5',
    title: 'Coordinate a virtual fireside chat with our Lead Developer',
    points: 600,
    difficulty: 'Hard',
    category: 'Events',
    deadline: 'August 01, 2026',
    status: 'Available'
  }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    name: 'Sarah Jenkins',
    university: 'Stanford University',
    points: 2450,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    rank: 2,
    name: 'Alex Rivera',
    university: 'MIT',
    points: 2100,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    rank: 3,
    name: 'You (Alex Chen)',
    university: 'UC Berkeley',
    points: 1850,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100',
    isCurrentUser: true
  },
  {
    rank: 4,
    name: 'Chloe Zhang',
    university: 'University of Toronto',
    points: 1600,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100'
  },
  {
    rank: 5,
    name: 'Marcus Vance',
    university: 'Oxford University',
    points: 1450,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100'
  }
];

export const PERKS: Perk[] = [
  {
    id: 'perk-1',
    title: 'Developer Swag Kit',
    pointsRequired: 300,
    category: 'Gear',
    description: 'Limited edition high-quality hoodie, custom stickers, thermo flask, and keycaps.',
    unlocked: true
  },
  {
    id: 'perk-2',
    title: 'VP Engineering 1:1 Mentorship',
    pointsRequired: 1000,
    category: 'Career',
    description: 'A dedicated 45-minute career advice and technical project feedback session.',
    unlocked: true
  },
  {
    id: 'perk-3',
    title: 'Fast-Track Internship Application',
    pointsRequired: 2000,
    category: 'Career',
    description: 'Skip the initial screen and jump directly to the live technical round for Summer 2027.',
    unlocked: false
  },
  {
    id: 'perk-4',
    title: 'Paid Trip to DevCon 2026',
    pointsRequired: 4000,
    category: 'Event',
    description: 'Full admission ticket, airfare, and luxury lodging included for our annual developer conference.',
    unlocked: false
  }
];

export const UNIVERSITIES = [
  { name: 'Stanford', logo: 'SU' },
  { name: 'MIT', logo: 'MIT' },
  { name: 'UC Berkeley', logo: 'UCB' },
  { name: 'Oxford', logo: 'OX' },
  { name: 'UofT', logo: 'UT' },
  { name: 'UCL', logo: 'UCL' }
];

export const FAQS = [
  {
    question: 'What does a Campus Ambassador do?',
    answer: 'Ambassadors act as the direct connection between our platform and their student body. You will host interactive workshops, represent the brand at campus fairs, distribute cool gear, and spearhead student growth initiatives.'
  },
  {
    question: 'What are the core requirements?',
    answer: 'You must be currently enrolled in an undergraduate or graduate program, have an interest in tech/software, and be excited about community building. No advanced engineering experience is strictly required!'
  },
  {
    question: 'How long does the program run?',
    answer: 'The program is structured per semester (approx. 4 months), with options to renew based on your engagement. Many of our past ambassadors transitioned into full-time summer internships!'
  },
  {
    question: 'Is this a paid role?',
    answer: 'Yes! Ambassadors receive a monthly baseline stipend, plus cash bonuses for completing specific growth targets and exclusive redeemable point perks.'
  }
];
