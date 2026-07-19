import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { Section } from '@/components/ui/Section/Section';
import { Container } from '@/components/ui/Container/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './Architecture.module.scss';

const layers = [
  {
    title: 'Data Ingestion Layer',
    description: 'Cloudflare Workers fetch data from GitHub API, npm, PyPI, and other sources. Rate-limited, fault-tolerant, and scheduled via Cron Triggers.',
    tech: ['Cloudflare Workers', 'Cron Triggers', 'R2 Storage', 'GitHub API'],
    icon: 'ph:cloud-arrow-down',
    color: '#06B6D4',
  },
  {
    title: 'Signal Processing Layer',
    description: 'D1 database stores normalized signals. Workers process raw data through extraction, normalization, and correlation pipelines.',
    tech: ['Cloudflare D1', 'Workers', 'KV Cache', 'Queue'],
    icon: 'ph:gear-six',
    color: '#7C3AED',
  },
  {
    title: 'Scoring Engine',
    description: 'Weighted multi-signal scoring with adaptive calibration. Historical pattern matching identifies breakout signatures.',
    tech: ['D1 Queries', 'Workers', 'ML Models', 'Feature Store'],
    icon: 'ph:brain',
    color: '#10B981',
  },
  {
    title: 'API & Presentation',
    description: 'Edge-served React dashboard with real-time updates. Public API for integrations. Cloudflare Pages for static delivery.',
    tech: ['Cloudflare Pages', 'React', 'Workers API', 'Edge Cache'],
    icon: 'ph:browser',
    color: '#F59E0B',
  },
];

export function Architecture() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <Section
      id="architecture"
      variant="alt"
      subtitle="Technical Architecture"
      title="Built on Cloudflare's global edge"
      description="Serverless-first architecture that scales from zero to millions of requests without infrastructure management."
    >
      <Container>
        <div ref={ref} className={styles.archGrid}>
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title}
              className={styles.archCard}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className={styles.archHeader}>
                <div className={styles.archIcon} style={{ color: layer.color, borderColor: `${layer.color}33`, background: `${layer.color}11` }}>
                  <Icon icon={layer.icon} width="24" height="24" />
                </div>
                <div className={styles.archLayer}>
                  <span className={styles.archLayerLabel}>Layer 0{i + 1}</span>
                </div>
              </div>
              <h3 className={styles.archTitle}>{layer.title}</h3>
              <p className={styles.archDescription}>{layer.description}</p>
              <div className={styles.archTech}>
                {layer.tech.map((t) => (
                  <span key={t} className={styles.archTechTag}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.archDiagram}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className={styles.diagramFlow}>
            <div className={styles.diagramNode}>
              <Icon icon="ph:github-logo" width="20" height="20" />
              <span>GitHub</span>
            </div>
            <Icon icon="ph:arrow-right" className={styles.diagramArrow} />
            <div className={styles.diagramNode}>
              <Icon icon="ph:lightning" width="20" height="20" />
              <span>Workers</span>
            </div>
            <Icon icon="ph:arrow-right" className={styles.diagramArrow} />
            <div className={styles.diagramNode}>
              <Icon icon="ph:database" width="20" height="20" />
              <span>D1</span>
            </div>
            <Icon icon="ph:arrow-right" className={styles.diagramArrow} />
            <div className={styles.diagramNode}>
              <Icon icon="ph:brain" width="20" height="20" />
              <span>Engine</span>
            </div>
            <Icon icon="ph:arrow-right" className={styles.diagramArrow} />
            <div className={styles.diagramNode}>
              <Icon icon="ph:browser" width="20" height="20" />
              <span>Pages</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
