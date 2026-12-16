'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { usePreloader } from '@/context/PreloaderContext';
import styles from './Navbar.module.css';

const navLinks = [
  { title: 'Home', url: '/' },
  { title: 'Products', url: '/products' },
  { title: 'Industries', url: '/industries' },
  { title: 'Capabilities', url: '/capabilities' },
  { title: 'About', url: '/about' },
  { title: 'Blog', url: '/blog' },
];

const footerLinks = [
  { title: 'Request Quote', url: '/contact' },
  { title: 'Capabilities', url: '/capabilities' },
  { title: 'Quality', url: '/quality' },
  { title: 'Sustainability', url: '/sustainability' },
];

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);
  const [hoveredFooter, setHoveredFooter] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const { preloaderDone } = usePreloader();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobile(mq.matches);
    const rafId = requestAnimationFrame(sync);
    mq.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener('change', sync);
    };
  }, []);

  // Track if footer is in view
  useEffect(() => {
    const footerElement = document.getElementById('site-footer');
    if (!footerElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { rootMargin: '0px', threshold: 0 }
    );

    observer.observe(footerElement);
    return () => observer.disconnect();
  }, []);

  // Close menu on click outside or Escape key
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (btnRef.current && btnRef.current.contains(e.target as Node)) {
        return;
      }
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', keyHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', keyHandler);
    };
  }, [isOpen]);

  return (
    <header>
      {/* Floating Desktop Bottom-Left Logo */}
      <AnimatePresence>
        {preloaderDone && !isFooterVisible && (
          <Link href="/" className={styles.logoLink}>
            <motion.div
              className={styles.floatingLogo}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src="/PV_Logo_Blue_Color_wo_Name_Transparent_Final.png"
                alt="Polyveda"
                width={38}
                height={38}
                className={styles.logoImg}
                priority
                draggable={false}
              />
              <span className={styles.logoText}>Polyveda</span>
            </motion.div>
          </Link>
        )}
      </AnimatePresence>

      {/* Subtle Frosted Scrim Behind Mobile Open Menu */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            className={styles.mobileBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MENU_EASE }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Unified Mobile Pill Header + Desktop Top-Right Floating Nav */}
      <div className={styles.floatingNavWrapper}>
        <Link href="/" className={styles.mobileBrandLink} aria-label="Polyveda Home">
          <Image
            src="/PV_Logo_Blue_Color_wo_Name_Transparent_Final.png"
            alt="Polyveda"
            width={32}
            height={32}
            className={styles.mobileBrandImg}
            priority
            draggable={false}
          />
          <span className={styles.mobileBrandText}>Polyveda</span>
        </Link>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              ref={menuRef}
              aria-label="Primary navigation"
              className={styles.morphedMenu}
              initial={
                isMobile
                  ? { opacity: 0, y: -10, scale: 0.97 }
                  : { opacity: 0, y: -8, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                isMobile
                  ? { opacity: 0, y: -8, scale: 0.97 }
                  : { opacity: 0, y: -6, scale: 0.97 }
              }
              transition={{ duration: 0.24, ease: MENU_EASE }}
            >
              <div className={styles.navLinksWrapper}>
                {navLinks.map((link, i) => {
                  const isHovered = hoveredNav === i;
                  const isActive = pathname === link.url;
                  return (
                    <div key={link.url} className={styles.navItemContainer}>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        transition={{
                          duration: 0.22,
                          delay: 0.03 + i * 0.025,
                          ease: MENU_EASE,
                        }}
                        onMouseEnter={() => setHoveredNav(i)}
                        onMouseLeave={() => setHoveredNav(null)}
                        className={styles.navLinkRow}
                      >
                        <motion.div
                          animate={{
                            width: isHovered ? 48 : 0,
                            marginRight: isHovered ? 12 : 0,
                          }}
                          transition={{ duration: 0.2, ease: MENU_EASE }}
                          style={{
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <svg
                            width="48"
                            height="31"
                            viewBox="0 0 105 62"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ flexShrink: 0, minWidth: '48px' }}
                          >
                            <path
                              d="M0 31 H103 M73.5 1.5 L103 31 L73.5 60.5"
                              stroke="var(--color-bg-dark)"
                              strokeWidth="4"
                              strokeLinejoin="miter"
                              strokeLinecap="square"
                              vectorEffect="non-scaling-stroke"
                            />
                          </svg>
                        </motion.div>

                        <Link
                          href={link.url}
                          className={styles.navLink}
                          aria-current={isActive ? 'page' : undefined}
                          style={isActive ? { color: 'var(--color-primary)' } : undefined}
                          onClick={() => setIsOpen(false)}
                        >
                          {link.title}
                        </Link>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              <div className={styles.footerLinksWrapper}>
                <div className={styles.footerGrid}>
                  {footerLinks.map((link, i) => {
                    const isHovered = hoveredFooter === i;
                    const isActive = pathname === link.url;
                    return (
                      <motion.div
                        key={link.url}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        transition={{
                          duration: 0.22,
                          delay: 0.14 + i * 0.025,
                          ease: MENU_EASE,
                        }}
                        onMouseEnter={() => setHoveredFooter(i)}
                        onMouseLeave={() => setHoveredFooter(null)}
                        className={styles.footerLinkContainer}
                      >
                        <Link
                          href={link.url}
                          className={styles.footerLink}
                          aria-current={isActive ? 'page' : undefined}
                          style={isActive ? { color: 'var(--color-primary)' } : undefined}
                          onClick={() => setIsOpen(false)}
                        >
                          {link.title}
                        </Link>
                        <motion.div
                          className={styles.footerHoverLine}
                          animate={{ scaleX: isHovered ? 1 : 0 }}
                          initial={{ scaleX: 0 }}
                          style={{ transformOrigin: 'left' }}
                          transition={{ duration: 0.18, ease: MENU_EASE }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          ref={btnRef}
          type="button"
          className={styles.menuToggleBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <motion.div
            animate={{ y: isOpen ? '-100%' : '0%' }}
            transition={{ duration: 0.22, ease: MENU_EASE }}
            className={styles.btnSlider}
          >
            <div className={styles.btnFaceWrapper}>
              <div className={styles.btnTextOpen}>MENU</div>
            </div>

            <div className={styles.btnFaceWrapper}>
              <div className={styles.btnTextClose}>CLOSE</div>
            </div>
          </motion.div>
        </button>
      </div>
    </header>
  );
}
