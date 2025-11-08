// src/pages/crm/AddPostPage.jsx
import React, { useState } from 'react';
import { createPost } from '../../services/postService'; // আমাদের সার্ভিস ইমপোর্ট

const AddPostPage = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('Submitting...');
    
    // API-তে পাঠানোর জন্য ডেটা প্রস্তুত
    const postData = {
      title: title,
      body: body,
      userId: 1, // ফেক API-এর জন্য একটি ডামি ইউজার আইডি
    };

    createPost(postData)
      .then(response => {
        console.log('API Response:', response.data);
        // JSONPlaceholder একটি ফেক রেসপন্স পাঠাবে (e.g., id: 101)
        setMessage(`Success! New post created with ID: ${response.data.id}`);
        setTitle('');
        setBody('');
      })
      .catch(error => {
        console.error("Failed to create post", error);
        setMessage('Error creating post.');
      });
  };

  return (
    <div>
      <h2>Add New Post (CRM)</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label>Body: </label>
          <textarea 
            value={body} 
            onChange={(e) => setBody(e.target.value)} 
            required 
          />
        </div>
        <button type="submit">Create Post</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddPostPage;