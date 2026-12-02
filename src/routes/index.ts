import { createBrowserRouter } from 'react-router';
import WelcomePage from '../pages/welcome/WelcomePage';
import DashboardLayout from '@/layouts/dashboardLayout';
import SigninWaPage from '@/pages/signinWa/signinWaPage';

const router = createBrowserRouter([
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: WelcomePage,
      },
      {
        path: 'signin-wa',
        Component: SigninWaPage,
      },
    ],
  },
]);

export { router };
