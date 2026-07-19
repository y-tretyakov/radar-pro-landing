export interface Signal {
  id: string;
  name: string;
  description: string;
  category: 'code' | 'community' | 'growth' | 'technology' | 'market';
  icon: string;
  weight: number;
}

export const signals: Signal[] = [
  {
    id: 'commit-velocity',
    name: 'Commit Velocity',
    description: 'Measures the rate and consistency of code contributions over time. High velocity with sustained momentum indicates active development.',
    category: 'code',
    icon: 'ph:git-commit',
    weight: 85,
  },
  {
    id: 'contributor-diversity',
    name: 'Contributor Diversity',
    description: 'Analyzes the geographic and organizational distribution of contributors. Diverse contributions reduce bus-factor risk.',
    category: 'community',
    icon: 'ph:users-three',
    weight: 72,
  },
  {
    id: 'issue-resolution',
    name: 'Issue Resolution Time',
    description: 'Tracks how quickly maintainers respond to and resolve issues. Fast resolution correlates with healthy project governance.',
    category: 'community',
    icon: 'ph:check-circle',
    weight: 78,
  },
  {
    id: 'pr-throughput',
    name: 'PR Throughput',
    description: 'Measures pull request merge frequency and review latency. High throughput signals an active, well-maintained codebase.',
    category: 'code',
    icon: 'ph:git-pull-request',
    weight: 80,
  },
  {
    id: 'release-cadence',
    name: 'Release Cadence',
    description: 'Tracks semantic versioning patterns and release frequency. Regular releases indicate project maturity and stability.',
    category: 'growth',
    icon: 'ph:rocket',
    weight: 75,
  },
  {
    id: 'star-growth',
    name: 'Star Growth Velocity',
    description: 'Analyzes star acquisition rate, not absolute count. Identifies projects gaining traction before they trend.',
    category: 'growth',
    icon: 'ph:star',
    weight: 90,
  },
  {
    id: 'fork-activity',
    name: 'Fork Activity',
    description: 'Measures not just fork count but active fork engagement. Active forks indicate ecosystem growth.',
    category: 'community',
    icon: 'ph:git-fork',
    weight: 65,
  },
  {
    id: 'dependency-graph',
    name: 'Dependency Graph Analysis',
    description: 'Analyzes the project\'s position in the dependency network. Projects with growing dependents show increasing adoption.',
    category: 'technology',
    icon: 'ph:graph',
    weight: 82,
  },
  {
    id: 'documentation-quality',
    name: 'Documentation Quality',
    description: 'Evaluates README completeness, API docs, examples, and contribution guides. Quality documentation drives adoption.',
    category: 'code',
    icon: 'ph:book-open-text',
    weight: 60,
  },
  {
    id: 'community-responsiveness',
    name: 'Community Responsiveness',
    description: 'Measures maintainer responsiveness in discussions, reviews, and support. Healthy communities retain contributors.',
    category: 'community',
    icon: 'ph:chat-circle-text',
    weight: 70,
  },
  {
    id: 'technology-innovation',
    name: 'Technology Innovation Score',
    description: 'Evaluates adoption of modern practices, architecture patterns, and technology choices.',
    category: 'technology',
    icon: 'ph:lightbulb',
    weight: 68,
  },
  {
    id: 'market-alignment',
    name: 'Market Alignment',
    description: 'Correlates project domain with industry trends, job postings, and investment patterns in the sector.',
    category: 'market',
    icon: 'ph:trend-up',
    weight: 76,
  },
];
