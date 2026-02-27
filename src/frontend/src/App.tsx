import React from 'react';
import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import DemoRegistrationPage from './pages/DemoRegistrationPage';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import SiteEditorPage from './pages/SiteEditorPage';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const coursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/courses',
  component: CoursesPage,
});

const demoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/demo',
  component: DemoRegistrationPage,
});

const studentDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student/dashboard',
  component: StudentDashboard,
});

const parentDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/parent/dashboard',
  component: ParentDashboard,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/dashboard',
  component: AdminDashboard,
});

const teacherDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/teacher/dashboard',
  component: TeacherDashboard,
});

const siteEditorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/site-editor',
  component: SiteEditorPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  coursesRoute,
  demoRoute,
  studentDashboardRoute,
  parentDashboardRoute,
  adminDashboardRoute,
  teacherDashboardRoute,
  siteEditorRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
