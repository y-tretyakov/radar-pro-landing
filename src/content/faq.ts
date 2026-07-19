export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: 'What makes Radar PRO different from GitHub Trending?',
    answer: 'GitHub Trending shows what\'s already popular. Radar PRO predicts what will be popular. We analyze leading indicators (commit velocity, contributor diversity, dependency adoption) to detect projects weeks or months before they trend on GitHub. This is the difference between a rearview mirror and a radar.'
  },
  {
    question: 'How does the scoring engine work?',
    answer: 'Our scoring engine processes 12+ signals across five dimensions: code health, community, growth, technology, and market alignment. Each signal is normalized, weighted, and combined using a proprietary algorithm. We don\'t just count stars — we analyze the quality and sustainability of growth.'
  },
  {
    question: 'Is Radar PRO free for open source projects?',
    answer: 'Yes. Radar PRO is free for individual developers and open source projects. We offer premium tiers for organizations, investors, and enterprises that need advanced analytics, historical data, API access, and custom alerts.'
  },
  {
    question: 'What data sources do you use?',
    answer: 'Currently, we analyze public GitHub data via the GitHub API. We\'re expanding to npm, PyPI, Crunchbase, Hacker News, Reddit, Discord, and other public sources. All data collection respects rate limits and terms of service.'
  },
  {
    question: 'How often is the data updated?',
    answer: 'Signals are updated in near real-time for tracked projects. The scoring engine recomputes scores every 6 hours. Historical data is retained indefinitely for trend analysis.'
  },
  {
    question: 'Can I contribute to Radar PRO?',
    answer: 'Absolutely. Radar PRO is open source under the MIT license. We welcome contributions of all kinds: code, documentation, design, signals research, and community building. See our CONTRIBUTING.md for guidelines.'
  },
  {
    question: 'What\'s the business model?',
    answer: 'Radar PRO is built on an open-core model. The core platform is MIT-licensed and free. We offer Cloud-hosted features, API access, team collaboration, and enterprise analytics as paid tiers. This ensures the project remains open and sustainable.'
  },
  {
    question: 'How do you protect user privacy?',
    answer: 'We collect minimal data: only GitHub OAuth for project tracking and email for waitlist/cloud features. We never sell data. We never show ads. We\'re committed to privacy-first operation.'
  },
  {
    question: 'Will there be a self-hosted version?',
    answer: 'Yes. We maintain a single-command Docker deployment for self-hosting. The Cloud version offers convenience; self-hosting offers data sovereignty. Both use the same core engine.',
  },
  {
    question: 'When will the Cloud version be available?',
    answer: 'We\'re in private beta. Join the waitlist to get early access. We\'re rolling out access in batches to ensure stability and gather feedback before the public launch.',
  },
];
