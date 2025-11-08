// src/pages/public/PostListPage.jsx
import React, { useEffect, useState } from 'react';
import { getPosts } from '../../services/postService';

const PostListPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getPosts();
        setPosts(response.data.slice(0, 10));
      } catch (err) {
        console.error('Failed to fetch posts', err);
        setError('Unable to load posts from the API service.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <p className="posts-list__status">Loading posts...</p>;
  }

  if (error) {
    return <p className="posts-list__status posts-list__status--error">{error}</p>;
  }

  return (
    <section className="posts-list">
      <header>
        <p className="posts-list__eyebrow">Latest updates</p>
        <h2>All Posts (via Fake API)</h2>
        <p>These entries come from JSONPlaceholder and are capped at ten for readability.</p>
      </header>

      <ul className="posts-list__items">
        {posts.map((post) => (
          <li key={post.id} className="posts-list__item">
            <h3 className="posts-list__title">{post.title}</h3>
            <p className="posts-list__body">{post.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PostListPage;
