import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { USER_ROLES } from './utils/constants';

// Public & Auth Pages
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/auth/Login';
import { RegisterRefugee } from './pages/auth/RegisterRefugee';
import { RegisterNGO } from './pages/auth/RegisterNGO';

// Refugee Portal Pages
import { RefugeeDashboard } from './pages/refugee/RefugeeDashboard';
import { RefugeeProfile } from './pages/refugee/RefugeeProfile';
import { ServicesDirectory } from './pages/refugee/ServicesDirectory';
import { RequestAssistance } from './pages/refugee/RequestAssistance';
import { TrackRequests } from './pages/refugee/TrackRequests';

// NGO Portal Pages
import { NgoDashboard } from './pages/ngo/NgoDashboard';
import { ManageServices } from './pages/ngo/ManageServices';
import { IncomingRequests } from './pages/ngo/IncomingRequests';
import { NgoProfile } from './pages/ngo/NgoProfile';

// Admin Portal Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { VerifyRefugees } from './pages/admin/VerifyRefugees';
import { ManageNgos } from './pages/admin/ManageNgos';
import { AllRequests } from './pages/admin/AllRequests';

import { AidMap } from './components/common/AidMap';
import { VerifyVoucher } from './pages/public/VerifyVoucher';
import { NotFound } from './pages/NotFound';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Public Routes */}
        <Route index element={<LandingPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register/refugee" element={<RegisterRefugee />} />
        <Route path="register/ngo" element={<RegisterNGO />} />
        <Route path="verify-voucher" element={<VerifyVoucher />} />
        <Route path="verify/:code" element={<VerifyVoucher />} />

        {/* Refugee Portal (Protected) */}
        <Route
          path="refugee/dashboard"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE]}>
              <RefugeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="refugee/profile"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE]}>
              <RefugeeProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="refugee/map"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE, USER_ROLES.NGO, USER_ROLES.ADMIN]}>
              <div className="max-w-7xl mx-auto px-4 py-8">
                <AidMap />
              </div>
            </ProtectedRoute>
          }
        />
        <Route
          path="refugee/services"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE]}>
              <ServicesDirectory />
            </ProtectedRoute>
          }
        />
        <Route
          path="refugee/request-new"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE]}>
              <RequestAssistance />
            </ProtectedRoute>
          }
        />
        <Route
          path="refugee/requests"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.REFUGEE]}>
              <TrackRequests />
            </ProtectedRoute>
          }
        />

        {/* NGO / Service Provider Portal (Protected) */}
        <Route
          path="ngo/dashboard"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.NGO]}>
              <NgoDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="ngo/services"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.NGO]}>
              <ManageServices />
            </ProtectedRoute>
          }
        />
        <Route
          path="ngo/requests"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.NGO]}>
              <IncomingRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="ngo/profile"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.NGO]}>
              <NgoProfile />
            </ProtectedRoute>
          }
        />

        {/* Admin Portal (Protected) */}
        <Route
          path="admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/verify-refugees"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <VerifyRefugees />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/ngos"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <ManageNgos />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/all-requests"
          element={
            <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <AllRequests />
            </ProtectedRoute>
          }
        />

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
