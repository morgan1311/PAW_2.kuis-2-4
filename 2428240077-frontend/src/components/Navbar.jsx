import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogIn, LogOut, ShieldCheck, User, UserPlus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">
            <GraduationCap size={19} />
          </span>
          <span>
            Portal Akademik
            <span className="brand-sub">NIM {import.meta.env.VITE_NIM || '2428240077'}</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Navigasi utama">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Beranda
          </NavLink>
          <NavLink to="/mahasiswa" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Mahasiswa
          </NavLink>
          <NavLink to="/prodi" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Prodi
          </NavLink>
          <NavLink to="/mahasiswa/tambah" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Tambah Mahasiswa
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/profil" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Profil (JWT)
            </NavLink>
          )}
        </nav>

        <div className="nav-auth">
          {isAuthenticated ? (
            <>
              <Link to="/profil" className="user-pill" title="Lihat profil akun">
                {isAdmin ? <ShieldCheck size={15} color="#7c3aed" /> : <User size={15} color="#059669" />}
                <span>{user.nama}</span>
                <span className={`badge ${isAdmin ? 'badge-admin' : 'badge-user'}`}>
                  {user.role.toUpperCase()}
                </span>
              </Link>
              <button type="button" onClick={handleLogout} className="btn btn-secondary btn-sm">
                <LogOut size={15} />
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                <LogIn size={15} />
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                <UserPlus size={15} />
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
