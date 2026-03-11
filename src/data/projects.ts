import type { Project } from '../types/project'

export const projects: readonly Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'A modern e-commerce platform with real-time inventory management and seamless checkout experience.',
    longDescription:
      'Full-featured e-commerce application built with React and Node.js. Features include product search with filters, cart management, Stripe payment integration, order tracking, and an admin dashboard for inventory management.',
    thumbnail: '/projects/placeholder.svg',
    images: ['/projects/placeholder.svg', '/projects/placeholder-detail-1.svg'],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe'],
    category: 'Web App',
    links: [
      { label: 'GitHub', url: 'https://github.com', type: 'github' },
      { label: 'Live Demo', url: 'https://example.com', type: 'demo' },
    ],
    featured: true,
    completedAt: '2025-08',
  },
  {
    id: 'task-management',
    title: 'Task Management App',
    description:
      'Collaborative task management tool with real-time updates and team workspace features.',
    longDescription:
      'A Trello-inspired task management application with drag-and-drop boards, real-time collaboration via WebSocket, team workspaces, and activity tracking. Built with a focus on performance and user experience.',
    thumbnail: '/projects/placeholder.svg',
    images: ['/projects/placeholder.svg', '/projects/placeholder-detail-2.svg'],
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'WebSocket', 'Tailwind'],
    category: 'Web App',
    links: [
      { label: 'GitHub', url: 'https://github.com', type: 'github' },
      { label: 'Live Demo', url: 'https://example.com', type: 'demo' },
    ],
    featured: true,
    completedAt: '2025-05',
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description:
      'Beautiful weather dashboard with location-based forecasts and interactive charts.',
    longDescription:
      'A weather application that provides detailed forecasts with interactive data visualization. Features include location search, 7-day forecast, hourly breakdown, and weather alerts. Uses OpenWeather API with data caching for performance.',
    thumbnail: '/projects/placeholder.svg',
    images: ['/projects/placeholder.svg'],
    techStack: ['React', 'D3.js', 'OpenWeather API', 'Vite'],
    category: 'Web App',
    links: [{ label: 'GitHub', url: 'https://github.com', type: 'github' }],
    featured: false,
    completedAt: '2025-02',
  },
]
