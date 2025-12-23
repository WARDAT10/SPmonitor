import React from 'react';


const Dashboard = React.lazy(() => import('../pages/Dashboard'));
const Doctordash = React.lazy(() => import('../pages/doctor/Doctordash'));
const Caregiverdash = React.lazy(() => import('../pages/caregiver/Caregiverdash'));
const UnderConstruction = () => <div style={{ padding: '20px' }}>Page Under Construction</div>;
const routes = [
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/doctor-dashboard', element: <Doctordash /> },
  { path: '/caregiver-dashboard', element: <Caregiverdash /> },
];

export default routes;