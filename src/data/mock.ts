import type { Project } from '../types';

export const initialProjects: Project[] = [
  {
    id: '1',
    title: 'School Management System',
    description: 'Comprehensive academic management system built during PKL.',
    longDescription: 'Developed using Laravel and MySQL. Includes features like student attendance, grade management, and automated report generation. Implements role-based access control for Teachers, Students, and Admins.',
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2069&auto=format&fit=crop',
    tags: ['Laravel', 'MySQL', 'Tailwind', 'PHP'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: '2',
    title: 'Inventory App',
    description: 'Cross-platform mobile application for warehouse inventory tracking.',
    longDescription: 'A Flutter mobile application integrated with a PostgreSQL backend via REST API. Features real-time stock updates, barcode scanning, and offline sync capabilities.',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop',
    tags: ['Flutter', 'Dart', 'PostgreSQL', 'REST API'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    id: '3',
    title: 'Personal Finance Dashboard',
    description: 'React-based dashboard for tracking expenses and income.',
    longDescription: 'Provides deep insights into financial habits with beautiful, interactive charts built using Recharts and Framer Motion for smooth data transitions. Data is stored in Supabase.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
    tags: ['Vite', 'React', 'TypeScript', 'Supabase'],
    demoUrl: '#',
  },
  {
    id: '4',
    title: 'Mobile Delivery Tracker',
    description: 'A native mobile application for real-time parcel tracking.',
    longDescription: 'Built with React Native. Uses Google Maps API for live tracking and push notifications for delivery updates. This is an example of a mobile/portrait layout to demonstrate how the UI handles vertical screenshots gracefully.',
    imageUrl: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2070&auto=format&fit=crop',
    tags: ['React Native', 'Maps API', 'Firebase'],
    demoUrl: '#',
    githubUrl: '#',
  }
];
