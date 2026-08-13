import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts & Protection
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';

// Common & Auth Pages
import HomePage from '../pages/common/HomePage';
import NotFoundPage from '../pages/common/NotFoundPage';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import GoogleCallback from '../pages/auth/GoogleCallback';

// Patient Pages

import PatientDashboardPage from '../pages/patient/PatientDashboardPage';
import PatientProfilePage from '../pages/patient/PatientProfilePage';
import RiskPredictionPage from '../pages/patient/RiskPredictionPage';
import ReportsPage from '../pages/patient/ReportsPage';
import ImageAnalysisPage from '../pages/patient/ImageAnalysisPage';
import AssistantPage from '../pages/patient/AssistantPage';
import TriagePage from '../pages/patient/TriagePage';
import RecommendationsPage from '../pages/patient/RecommendationsPage';
import HealthTrendsPage from '../pages/patient/HealthTrendsPage';

// Doctor Pages
import DoctorDashboardPage from '../pages/doctor/DoctorDashboardPage';
import DoctorPatientsPage from '../pages/doctor/DoctorPatientsPage';
import DoctorPatientDetailPage from '../pages/doctor/DoctorPatientDetailPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/auth/google/callback" element={<GoogleCallback />} />


      {/* Protected Patient Routes */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute allowedRoles={['PATIENT', 'ADMIN']}>
            <DashboardLayout role="patient" />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/patient/dashboard" replace />} />
        <Route path="dashboard" element={<PatientDashboardPage />} />
        <Route path="profile" element={<PatientProfilePage />} />
        <Route path="risk-prediction" element={<RiskPredictionPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="image-analysis" element={<ImageAnalysisPage />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route path="triage" element={<TriagePage />} />
        <Route path="recommendations" element={<RecommendationsPage />} />
        <Route path="health-trends" element={<HealthTrendsPage />} />
      </Route>

      {/* Protected Doctor Routes */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute allowedRoles={['DOCTOR', 'ADMIN']}>
            <DashboardLayout role="doctor" />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/doctor/dashboard" replace />} />
        <Route path="dashboard" element={<DoctorDashboardPage />} />
        <Route path="patients" element={<DoctorPatientsPage />} />
        <Route path="patient/:id" element={<DoctorPatientDetailPage />} />
      </Route>

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
