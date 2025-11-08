import api from './api';
// src/services/postService.js
export const getPosts = () => {
  return api.get('/posts');
};
export const createPost = (postData) => {
  return api.post('/posts', postData);
};
export const updatePost = (postId, postData) => {
  return api.put(`/posts/${postId}`, postData);
};
export const deletePost = (postId) => {
  return api.delete(`/posts/${postId}`);
};