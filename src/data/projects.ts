import type { Project } from '../types/project'

export const projects: readonly Project[] = [
  {
    id: 'part-time-master',
    title: 'part-time-master',
    description:
      '알바 시간을 입력하면 자동으로 예상 월급을 계산해주고, 일한 시간을 한눈에 볼 수 있어요.',
    longDescription:
      '알바 시간을 입력하면 자동으로 예상 월급을 계산해주고, 일한 시간을 한눈에 볼 수 있는 웹 애플리케이션입니다. xcode로 구축하고, CoreData를 사용하여 사용자 데이터를 관리하였습니다. Swift와 UIKit을 활용하여 직관적인 UI를 구현하였으며, 사용자 경험을 최우선으로 고려하여 설계되었습니다.',
    thumbnail: '/projects/dash.png',
    images: ['/projects/dash.png', '/projects/log.png', '/projects/setting.png'],
    techStack: ['xcode', 'Swift', 'UIKit', 'CoreData'],
    category: 'iOS App',
    links: [
      { label: 'GitHub', url: 'https://github.com/oh56566/part-time-master.git', type: 'github' },
    ],
    featured: true,
    completedAt: '2025-08',
    imageAspect: 'portrait',
  },
  {
    id: 'gamestore',
    title: 'Game Store website',
    description:
      'react + typescript gamestore web site',
    longDescription:
      'Game Store & Library Web Application 사용자가 게임을 탐색하고, 장바구니에 담아 구매하며, 구매한 게임을 개인 라이브러리에서 관리할 수 있는 React 기반의 게임 스토어 웹 애플리케이션입니다.',
    thumbnail: '/projects/store_home.png',
    images: ['/projects/store_home.png'],
    techStack: ['React', 'TypeScript', 'Bootstrap', 'Tailwind'],
    category: 'Web App',
    links: [
      { label: 'GitHub', url: 'https://github.com/oh56566/gamestore.git', type: 'github' },
      { label: 'vercel', url: 'https://finalgamestore.vercel.app/', type: 'demo' },
    ],
    featured: true,
    completedAt: '2025-05',
  },
]
