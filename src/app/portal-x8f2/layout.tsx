import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import styles from './AdminLayout.module.css';

export const metadata: Metadata = {
  title: 'Admin | Polyveda',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Image
            src="/PV_Logo_Blue_Color_wo_Name_Transparent_Final.png"
            alt="Polyveda"
            width={28}
            height={28}
            style={{ height: 'auto', display: 'block' }}
          />
          <span>Polyveda Admin</span>
        </div>
        <nav className={styles.nav} aria-label="Admin Navigation">
          <Link href="/portal-x8f2/leads" className={styles.navLink}>
            Enquiries & Leads
          </Link>
          <Link href="/portal-x8f2/posts" className={styles.navLink}>
            Blog CMS
          </Link>
        </nav>
      </aside>
      <div className={styles.mainContent}>{children}</div>
    </div>
  );
}
