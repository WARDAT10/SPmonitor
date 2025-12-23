import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/login';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Layout from './components/layout/Layout';
import routes from './routes/routes';
import Doctordash from './pages/doctor/Doctordash';
import Caregiverdash from './pages/caregiver/Caregiverdash';

// Loading component
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    backgroundColor: '#0A192F',
    color: '#64FFDA'
  }}>
    <div>Loading...</div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LoginPage />} /> 
            {/* Protected Routes */}
            <Route element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              {routes.map(({ path, element }, index) => (
                <Route 
                  key={index} 
                  path={path} 
                  element={element} 
                />
              ))}
            </Route> 
            <Route path="/doctor-dashboard" element={<Doctordash />} />
            <Route path="/caregiver-dashboard" element={<Caregiverdash />} />
            {/* Wildcard redirect */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />  
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
