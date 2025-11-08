// src/services/api.js
import axios from 'axios';

// আমাদের ফেক API-এর বেস URL
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/posts',
});

export default api;