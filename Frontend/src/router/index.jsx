// src/router/index.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import CrmLayout from '../components/layout/CrmLayout';

// Public Pages
import HomePage from '../pages/public/HomePage'; // (এই ফাইলটি তৈরি করে নেবেন)
import PostListPage from '../pages/public/PostListPage';

// CRM Pages
import DashboardPage from '../pages/crm/DashboardPage'; // (এই ফাইলটি তৈরি করে নেবেন)
import AddPostPage from '../pages/crm/AddPostPage';

const router = createBrowserRouter([
  {
    // রুট ১: পাবলিক সাইট
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> }, // "/" রুট
      { path: 'posts', element: <PostListPage /> }, // "/posts" রুট
    ],
  },
  {
    // রুট ২: CRM প্যানেল
    path: '/crm',
    element: <CrmLayout />,
    children: [
      { index: true, element: <DashboardPage /> }, // "/crm" রুট
      { path: 'add-post', element: <AddPostPage /> }, // "/crm/add-post" রুট
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;