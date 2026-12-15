'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, LayoutGroup, Variants } from 'framer-motion';
import Image from 'next/image';
import { usePreloader } from '@/context/PreloaderContext';
import styles from './Navbar.module.css';

const navLinks = [
  { title: "Home", url: "/" },
  { title: "Products", url: "/products" },
  { title: "Industries", url: "/industries" },
  { title: "Capabilities", url: "/capabilities" },
  { title: "About", url: "/about" },
  { title: "Blog", url: "/blog" }
];

const footerLinks = [
  { title: "Request Quote", url: "/contact" },
  { title: "Capabilities", url: "/capabilities" },
  { title: "Quality", url: "/quality" },
  { title: "Sustainability", url: "/sustainability" }
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);
  const [hoveredFooter, setHoveredFooter] = useState<number | null>(null);
  const [menuWidth, setMenuWidth] = useState(440);
  const [menuHeight, setMenuHeight] = useState(520);
  const [closedWidth, setClosedWidth] = useState(110);
  const [closedHeight, setClosedHeight] = useState(46);
  const [closedOffset, setClosedOffset] = useState(8);
  const [isMobile, setIsMobile] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const { preloaderDone } = usePreloader();

  // Compute safe menu dimensions on mount + resize
  useEffect(() => {
    const updateDimensions = () => {
      const vw = window.innerWidth;
      if (vw <= 768) {
        setIsMobile(true);
        setMenuWidth(vw - 24);
        setMenuHeight(500);
        setClosedWidth(82);
        setClosedHeight(36);
        setClosedOffset(5);
      } else {
        setIsMobile(false);
        setMenuWidth(440);
        setMenuHeight(520);
        setClosedWidth(110);
        setClosedHeight(46);
        setClosedOffset(8); // Matches top: 8px, right: 8px in .menuToggleBtn
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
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
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", keyHandler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", keyHandler);
    };
  }, [isOpen]);

  const menuAnimation: Variants = {
    open: {
      width: `${menuWidth}px`,
      height: isMobile ? "468px" : `${menuHeight}px`,
      top: isMobile ? "-1px" : "0px",
      right: isMobile ? "-1px" : "0px",
      borderRadius: isMobile ? "24px" : "8px",
      opacity: 1,
      pointerEvents: "auto",
      transition: { type: "spring", stiffness: 60, damping: 14, mass: 1 }
    },
    closed: {
      width: `${closedWidth}px`,
      height: `${closedHeight}px`,
      top: `${closedOffset}px`,
      right: `${closedOffset}px`,
      borderRadius: isMobile ? "9999px" : "6px",
      opacity: isMobile ? 0 : 1,
      pointerEvents: "none",
      transition: isMobile
        ? {
            type: "spring",
            stiffness: 90,
            damping: 18,
            delay: 0.12,
            opacity: { duration: 0.16, delay: 0.25 }
          }
        : { type: "spring", stiffness: 60, damping: 14, mass: 1, delay: 0.2 }
    }
  };

  const perspectiveAnimation: Variants = {
    initial: { opacity: 0, rotateX: 100, translateY: 80 },
    enter: (i: number) => ({
      opacity: 1,
      rotateX: 0,
      translateY: 0,
      translateX: 0,
      transition: {
        delay: i * 0.03,
        type: "spring",
        stiffness: 80,
        damping: 15,
        mass: 0.8
      }
    }),
    exit: { opacity: 0, transition: { duration: 0.1 } }
  };

  const footerAnimation: Variants = {
    initial: { opacity: 0, y: 20 },
    enter: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.24 + i * 0.05,
        type: "spring",
        stiffness: 90,
        damping: 16,
        mass: 0.8
      }
    }),
    exit: { opacity: 0, transition: { duration: 0.1 } }
  };

  return (
    <header>
    <LayoutGroup>
      {/* Floating Logo — fades out when footer is visible */}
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

      {/* Unified Mobile Pill Header + Desktop Floating Morphed Menu */}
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

        <motion.nav 
          ref={menuRef}
          aria-label="Primary navigation"
          className={styles.morphedMenu}
          variants={menuAnimation}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
        >
          <div className={styles.navLinksWrapper}>
            <AnimatePresence>
              {isOpen && navLinks.map((link, i) => {
                const isHovered = hoveredNav === i;
                const isActive = pathname === link.url;
                return (
                  <div key={i} className={styles.navItemContainer}>
                    <motion.div
                      custom={i}
                      variants={perspectiveAnimation}
                      initial="initial"
                      animate="enter"
                      exit="exit"
                      onMouseEnter={() => setHoveredNav(i)}
                      onMouseLeave={() => setHoveredNav(null)}
                      className={styles.navLinkRow}
                    >
                      <motion.div
                        animate={{ width: isHovered ? 48 : 0, marginRight: isHovered ? 12 : 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', flexShrink: 0 }}
                      >
                        <svg 
                          width="48" height="31" viewBox="0 0 105 62" fill="none" 
                          xmlns="http://www.w3.org/2000/svg"
                          style={{ flexShrink: 0, minWidth: '48px' }}
                        >
                          <path d="M0 31 H103 M73.5 1.5 L103 31 L73.5 60.5" stroke="var(--color-bg-dark)" strokeWidth="4" strokeLinejoin="miter" strokeLinecap="square" vectorEffect="non-scaling-stroke"/>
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
            </AnimatePresence>
          </div>

          <div className={styles.footerLinksWrapper}>
            <AnimatePresence>
              {isOpen && (
                <div className={styles.footerGrid}>
                  {footerLinks.map((link, i) => {
                    const isHovered = hoveredFooter === i;
                    const isActive = pathname === link.url;
                    return (
                      <motion.div
                        key={i}
                        custom={i}
                        variants={footerAnimation}
                        initial="initial"
                        animate="enter"
                        exit="exit"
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
                          transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>

        <button 
          ref={btnRef}
          type="button"
          className={styles.menuToggleBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <motion.div 
            animate={{ y: isOpen ? "-100%" : "0%" }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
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
    </LayoutGroup>
    </header>
  );
}
