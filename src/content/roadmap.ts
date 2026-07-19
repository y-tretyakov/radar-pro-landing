export interface RoadmapItem {
  phase: string;
  title: string;
  description: string;
  items: string[];
  status: 'completed' | 'in-progress' | 'planned';
  quarter: string;
}

export const roadmap: RoadmapItem[] = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    description: 'Core intelligence platform with GitHub data sources',
    items: [
      'GitHub API integration with OAuth',
      '12-signal analysis engine',
      'Project scoring algorithm v1',
      'Web dashboard with real-time updates',
      'Trend detection and alerts',
    ],
    status: 'in-progress',
    quarter: 'Q3 2026',
  },
  {
    phase: 'Phase 2',
    title: 'Expansion',
    description: 'Multi-source intelligence and advanced analytics',
    items: [
      'Package manager integration (npm, PyPI, cargo)',
      'Social signal aggregation (HN, Reddit, X)',
      'Historical trend analysis',
      'Custom alert rules engine',
      'Team collaboration features',
    ],
    status: 'planned',
    quarter: 'Q4 2026',
  },
  {
    phase: 'Phase 3',
    title: 'Prediction',
    description: 'AI-powered prediction and recommendations',
    items: [
      'Machine learning prediction models',
      'Personalized project recommendations',
      'Anomaly detection for unusual growth',
      'Technology trend forecasting',
      'Portfolio tracking for investors',
    ],
    status: 'planned',
    quarter: 'Q1 2027',
  },
  {
    phase: 'Phase 4',
    title: 'Ecosystem',
    description: 'Platform API and community marketplace',
    items: [
      'Public REST API and GraphQL endpoints',
      'Plugin system for custom signals',
      'Community signal marketplace',
      'VS Code and GitHub Actions integrations',
      'Self-hosted deployment package',
    ],
    status: 'planned',
    quarter: 'Q2 2027',
  },
  {
    phase: 'Phase 5',
    title: 'Scale',
    description: 'Enterprise features and global scale',
    items: [
      'Enterprise SSO and RBAC',
      'Custom scoring models',
      'Advanced analytics and reporting',
      'SLA-backed API guarantees',
      'Multi-region deployment support',
    ],
    status: 'planned',
    quarter: 'Q3 2027',
  },
];
