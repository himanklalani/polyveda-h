'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../posts/Posts.module.css';

export default function AdminLoginPage() {
  const router = useRouter();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/portal-x8f2/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Access denied.');
        setSubmitting(false);
        return;
      }
      router.push('/portal-x8f2/leads');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '64px auto', background: '#ffffff', padding: '32px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: '#0f172a', marginBottom: '8px' }}>
        Polyveda Admin Sign In
      </h1>
      <p style={{ fontSize: '14px', color: '#475569', marginBottom: '24px' }}>
        Enter the workspace passcode to access leads and blog drafts.
      </p>
      {error && (
        <div role="alert" style={{ background: '#fee2e2', color: '#b91c1c', padding: '10px 12px', borderRadius: '6px', fontSize: '13px', marginBottom: '16px' }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className={styles.editorForm} style={{ boxShadow: 'none', padding: 0 }}>
        <div className={styles.formGroup}>
          <label htmlFor="admin-passcode">Passcode</label>
          <input
            id="admin-passcode"
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            required
            autoComplete="current-password"
            placeholder="Enter admin passcode"
          />
        </div>
        <button type="submit" className={styles.btnPrimary} disabled={submitting}>
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
