import dbConnect from '@/lib/mongoose';
import { Enquiry } from '@/models/Enquiry';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE_NAME, verifyAdminSessionCookie } from '@/lib/adminAuth';
import type { Metadata } from 'next';
import styles from './Admin.module.css';

export const metadata: Metadata = {
  title: 'Internal Admin | Polyveda Leads',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-dynamic';

interface LeadRow {
  _id: { toString(): string };
  createdAt: Date | string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  primaryChallenge?: string;
  solutionType?: string;
  estimatedVolume?: string;
  projectDetails: string;
  source: string;
}

export default async function SecretLeadsPanel() {
  const cookieStore = await cookies();
  const isAuthed = await verifyAdminSessionCookie(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
  if (!isAuthed) {
    redirect('/portal-x8f2/login');
  }

  let leads: LeadRow[] = [];
  let dbUnavailable = false;
  try {
    const conn = await dbConnect();
    if (!conn) {
      dbUnavailable = true;
    } else {
      leads = (await Enquiry.find().sort({ createdAt: -1 }).lean()) as unknown as LeadRow[];
    }
  } catch (e) {
    console.warn('Could not fetch leads (DB offline):', e);
    dbUnavailable = true;
  }

  return (
    <div className={styles.adminContainer}>
      <header className={styles.header}>
        <h1>Internal Leads Dashboard</h1>
        <p>Internal sales enquiries. Keep credentials private.</p>
      </header>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Company</th>
              <th>Contact</th>
              <th>Industry &amp; Need</th>
              <th>Details</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {dbUnavailable ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  Database is offline. Connect MONGODB_URI to view stored enquiries.
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyState}>No enquiries received yet.</td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead._id.toString()}>
                  <td className={styles.dateCell}>
                    {new Date(lead.createdAt).toLocaleDateString()} <br />
                    <span className={styles.time}>{new Date(lead.createdAt).toLocaleTimeString()}</span>
                  </td>
                  <td>{lead.fullName}</td>
                  <td className={styles.companyCell}>{lead.companyName}</td>
                  <td>
                    <a href={`mailto:${lead.email}`}>{lead.email}</a> <br />
                    <a href={`tel:${lead.phone}`}>{lead.phone}</a>
                  </td>
                  <td>
                    <span className={styles.badge}>{lead.industry}</span>
                    {(lead.solutionType || lead.primaryChallenge || lead.estimatedVolume) && (
                      <div className={styles.metaStack}>
                        {lead.solutionType && <span>{lead.solutionType}</span>}
                        {lead.primaryChallenge && <span>{lead.primaryChallenge}</span>}
                        {lead.estimatedVolume && <span>{lead.estimatedVolume}</span>}
                      </div>
                    )}
                  </td>
                  <td className={styles.detailsCell}>
                    <details className={styles.expandableDetails}>
                      <summary>View Details</summary>
                      <div className={styles.detailsContent}>{lead.projectDetails}</div>
                    </details>
                  </td>
                  <td><span className={styles.sourceBadge}>{lead.source}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
