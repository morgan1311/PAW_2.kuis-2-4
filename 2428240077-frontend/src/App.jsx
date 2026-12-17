import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import HomePage from '@/pages/HomePage';
import MahasiswaListPage from '@/pages/MahasiswaListPage';
import MahasiswaDetailPage from '@/pages/MahasiswaDetailPage';
import MahasiswaFormPage from '@/pages/MahasiswaFormPage';
import ProdiPage from '@/pages/ProdiPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ProfilePage from '@/pages/ProfilePage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/mahasiswa" element={<MahasiswaListPage />} />
            <Route path="/mahasiswa/:id" element={<MahasiswaDetailPage />} />
            <Route path="/prodi" element={<ProdiPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
              path="/mahasiswa/tambah"
              element={
                <ProtectedRoute>
                  <MahasiswaFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mahasiswa/:id/edit"
              element={
                <ProtectedRoute>
                  <MahasiswaFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profil"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
