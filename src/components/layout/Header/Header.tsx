import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from '@iconify/react';
import { cn } from '@/utils/cn';
import { useTheme } from '@/store/theme';
import { Button } from '@/components/ui/Button/Button';
import styles from './Header.module.scss';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Signals', href: '#signals' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'FAQ', href: '#faq' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const headerClass = cn(
    styles.header,
    scrolled ? styles['header--scrolled'] : undefined
  );

  return (
    <header className={headerClass}>
      <div className={styles.headerInner}>
        <a href="#" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Icon icon="ph:radar" width="24" height="24" />
          </div>
          <span className={styles.logoText}>Radar<span className="gradient-text">PRO</span></span>
        </a>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <button
            onClick={toggle}
            className={styles.themeToggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Icon icon={theme === 'dark' ? 'ph:sun' : 'ph:moon'} width="20" height="20" />
          </button>

          <Button variant="gradient" size="sm" href="#waitlist">
            Join Waitlist
          </Button>

          <button
            className={styles.mobileMenuButton}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className={cn(styles.hamburger, mobileOpen ? styles['hamburger--open'] : undefined)} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <nav className={styles.mobileNav}>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button variant="gradient" size="lg" href="#waitlist" className={styles.mobileCta}>
                Join Waitlist
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
