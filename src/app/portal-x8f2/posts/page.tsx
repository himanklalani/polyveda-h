'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Posts.module.css';

interface AdminPostItem {
  _id: string;
  title: string;
  category: string;
  published: boolean;
  createdAt: string;
}

export default function PostsAdmin() {
  const [posts, setPosts] = useState<AdminPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/portal-x8f2/posts')
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Unable to load posts.');
        }
        return Array.isArray(data) ? data : [];
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unable to load posts.');
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/portal-x8f2/posts/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data?.error || 'Delete failed.');
        return;
      }
      setPosts((prev) => prev.filter((p) => p._id !== id));
      setConfirmDeleteId(null);
    } catch {
      setError('Network error while deleting post.');
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Blog Posts</h1>
        <Link href="/portal-x8f2/posts/new" className={styles.btnPrimary}>
          Create New Post
        </Link>
      </header>

      {error && (
        <div role="alert" className={styles.uploadError} style={{ marginBottom: '16px' }}>
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading posts</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post._id}>
                  <td>{post.title}</td>
                  <td>{post.category}</td>
                  <td>
                    <span className={post.published ? styles.badgeSuccess : styles.badgeDraft}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className={styles.dateCell}>{new Date(post.createdAt).toLocaleDateString()}</td>
                  <td className={styles.actions}>
                    <Link href={`/portal-x8f2/posts/${post._id}`} className={styles.btnSecondary}>
                      Edit
                    </Link>
                    {confirmDeleteId === post._id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleDelete(post._id)}
                          className={styles.btnDanger}
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className={styles.btnSecondary}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(post._id)}
                        className={styles.btnDanger}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {posts.length === 0 && !error && (
                <tr>
                  <td colSpan={5} className={styles.emptyState}>
                    No posts found. Create your first post!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
