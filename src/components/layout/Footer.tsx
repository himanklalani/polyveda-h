import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/data/siteConfig';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={styles.innerWrap}>
        <div className={styles.container}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.brandLockup} aria-label="Polyveda Packaging Solutions Home">
              <Image
                src="/Polyveda_Logo_Blue_Color_Transparent_Logo_v2.png"
                alt="Polyveda Packaging Solutions"
                width={176}
                height={50}
                style={{ height: 'auto' }}
                className={styles.logoImg}
              />
            </Link>
            <p className={styles.desc}>
              Reusable polypropylene packaging for Indian supply chains. Custom boxes, trays, crates, and sheets built to outlast cardboard.
            </p>
            <div className={styles.metaPill}>
              <span>Made in India · 50+ factory trips · Custom sizing</span>
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.column}>
              <h3>Products</h3>
              <Link href="/products/pp-corrugated-boxes">PP Corrugated Boxes</Link>
              <Link href="/products/custom-pp-trays">Custom PP Trays</Link>
              <Link href="/products/pp-trunks-crates">PP Trunks &amp; Crates</Link>
              <Link href="/products/floor-protection-sheets">Floor Protection</Link>
              <Link href="/products/signage-retail-displays">Signage &amp; Displays</Link>
            </div>

            <div className={styles.column}>
              <h3>Industries</h3>
              <Link href="/industries/automotive">Automotive</Link>
              <Link href="/industries/electronics">Electronics</Link>
              <Link href="/industries/ecommerce">E-Commerce</Link>
              <Link href="/industries/healthcare">Healthcare &amp; Pharma</Link>
              <Link href="/industries/construction">Construction</Link>
              <Link href="/industries/logistics">Business Logistics</Link>
            </div>

            <div className={styles.column}>
              <h3>Company</h3>
              <Link href="/about">About Us</Link>
              <Link href="/capabilities">Capabilities</Link>
              <Link href="/sustainability">Sustainability</Link>
              <Link href="/quality">Quality</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className={styles.column}>
              <h3>Legal</h3>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <Link href="/cookies-policy">Cookies Policy</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>&copy; {new Date().getFullYear()} Polyveda. All rights reserved.</p>
          <div className={styles.bottomRight}>
            <a href={`mailto:${SITE_CONFIG.email}`} className={styles.contactLink}>
              {SITE_CONFIG.email}
            </a>
            {SITE_CONFIG.phone && (
              <>
                <span className={styles.dotSep} aria-hidden="true">·</span>
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} className={styles.contactLink}>
                  {SITE_CONFIG.phone}
                </a>
              </>
            )}
            <span className={styles.dotSep} aria-hidden="true">·</span>
            <span>{SITE_CONFIG.city}</span>
          </div>
        </div>
      </div>

      {/* Full-Bleed Miniature Circular Packaging Diorama */}
      <div className={styles.dioramaStage} aria-hidden="true">
        <Image
          src="https://res.cloudinary.com/xkeljar3/image/upload/f_auto,q_auto/v1797417723/polyveda/footer-diorama.jpg"
          alt=""
          width={1376}
          height={768}
          sizes="100vw"
          className={styles.dioramaImg}
        />
        <div className={styles.dioramaFadeTop} />
      </div>
    </footer>
  );
}
