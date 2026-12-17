import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/api/axiosInstance';
import { hasErrors, validateLoginForm } from '@/utils/validation';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/mahasiswa';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validateLoginForm(form);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) return;

    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, 'Login gagal'));
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAccount = (email, password) => {
    setForm({ email, password });
    setErrors({});
    setServerError('');
  };

  return (
    <div className="auth-container">
      <div className="card">
        <div style={{ marginBottom: 18 }}>
          <h1 className="page-title">Login Akun</h1>
          <p className="page-subtitle">Masuk untuk mendapatkan token JWT dan mengakses halaman terlindungi.</p>
        </div>

        {location.state?.from && (
          <div className="alert alert-warning" style={{ marginBottom: 16 }}>
            <span>
              Halaman <code className="code-inline">{location.state.from.pathname}</code> wajib login terlebih dahulu.
            </span>
          </div>
        )}

        {serverError && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-stack" noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              className={`input ${errors.email ? 'input-error' : ''}`}
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="nama@kampus.ac.id"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              className={`input ${errors.password ? 'input-error' : ''}`}
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="Masukkan password"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <LogIn size={16} />
            {submitting ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', marginBottom: 8 }}>
            Akun uji hasil seed database:
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillDemoAccount('admin@kampus.ac.id', 'admin123')}
            >
              Isi Akun Admin
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillDemoAccount('user@kampus.ac.id', 'user123')}
            >
              Isi Akun User
            </button>
          </div>
        </div>

        <p style={{ marginTop: 16, marginBottom: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Belum punya akun?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
