// src/App.jsx
import React from 'react';
import AppRouter from './router';
import './assets/styles/global.css'; // (CSS ফাইলটি নিচে দিচ্ছি)

function App() {
  return (
    <div className="App">
      <AppRouter />
    </div>
  );
}

export default App;