import { Icon } from '@iconify/react';
import { Container } from '@/components/ui/Container/Container';
import styles from './Footer.module.scss';

interface FooterLink {
  label: string;
  href: string;
}

const footerLinks: Record<string, FooterLink[]> = {
  Product: [
    { label: 'Features', href: '#signals' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Pricing', href: '#investor' },
    { label: 'Changelog', href: '#' },
  ],
  Community: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Discord', href: '#' },
    { label: 'Telegram', href: '#' },
    { label: 'Twitter / X', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Contributing', href: '#' },
    { label: 'Code of Conduct', href: '#' },
    { label: 'Security', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Open Source', href: '#philosophy' },
    { label: 'Sponsors', href: '#sponsors' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>
              <Icon icon="ph:radar" width="20" height="20" />
              <span>Radar PRO</span>
            </div>
            <p className={styles.footerDescription}>
              Open Source Intelligence Platform. Discover the next great open source project before everyone else.
            </p>
            <div className={styles.footerSocial}>
              <a href="https://github.com" className={styles.socialLink} aria-label="GitHub">
                <Icon icon="ph:github-logo" width="20" height="20" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Discord">
                <Icon icon="ph:discord-logo" width="20" height="20" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Telegram">
                <Icon icon="ph:telegram-logo" width="20" height="20" />
              </a>
              <a href="#" className={styles.socialLink} aria-label="X / Twitter">
                <Icon icon="ph:x-logo" width="20" height="20" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className={styles.footerColumn}>
              <h4 className={styles.footerColumnTitle}>{category}</h4>
              <ul className={styles.footerLinks}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={styles.footerLink}
                      {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Radar PRO. Open source under MIT License.</p>
          <div className={styles.footerBottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
