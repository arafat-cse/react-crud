// src/pages/public/PostListPage.jsx
import React, { useState, useEffect } from 'react';
import { getPosts } from '../../services/postService'; // আমাদের সার্ভিস ইমপোর্ট

const PostListPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then(response => {
        // API থেকে অনেক ডেটা আসে, আমরা প্রথম ১০টি নিচ্ছি
        setPosts(response.data.slice(0, 10)); 
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to fetch posts", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading posts...</p>;
  }

  return (
    <div>
      <h2>All Posts (from Fake API)</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostListPage;