// src/router/index.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Layouts
import PublicLayout from '../components/layout/PublicLayout';
import CrmLayout from '../components/layout/CrmLayout';

// Public Pages
import HomePage from '../pages/public/HomePage';
import PostListPage from '../pages/public/PostListPage';

// CRM Pages
import DashboardPage from '../pages/crm/DashboardPage';
import AddPostPage from '../pages/crm/AddPostPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'posts', element: <PostListPage /> },
    ],
  },
  {
    path: '/crm',
    element: <CrmLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'add-post', element: <AddPostPage /> },
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
