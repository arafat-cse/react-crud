// src/pages/crm/AddPostPage.jsx
import React, { useState } from 'react';
import { createPost } from '../../services/postService';

const AddPostPage = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('Submitting...');

    try {
      const response = await createPost({
        title,
        body,
        userId: 1,
      });

      setMessage(`Success! New post created with ID: ${response.data.id}`);
      setTitle('');
      setBody('');
    } catch (error) {
      console.error('Failed to create post', error);
      setMessage('Error creating post. Please try again.');
    }
  };

  return (
    <section className="form-card">
      <h2> Add New Post</h2>
      <p className="form-card__lead">Use this form to add content to the CRM workspace.</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            placeholder="Write a compelling title"
          />
        </div>

        <div className="form-field">
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            rows="5"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            required
            placeholder="Add the details for your post"
          />
        </div>

        <button type="submit" className="btn-primary">
          Create Post
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </section>
  );
};

export default AddPostPage;
