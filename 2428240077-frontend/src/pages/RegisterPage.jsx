import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/api/axiosInstance';
import { hasErrors, validateRegisterForm } from '@/utils/validation';

const INITIAL_REGISTER = {
  nama: '',
  email: '',
  password: '',
  confirmPassword: '',
  alamat: {
    jalan: '',
    kota: '',
  },
};

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_REGISTER);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (Object.keys(touched).length > 0) {
        setErrors(validateRegisterForm(next));
      }
      return next;
    });
  };

  const updateAlamatField = (subField, value) => {
    setForm((prev) => {
      const next = {
        ...prev,
        alamat: {
          ...prev.alamat,
          [subField]: value,
        },
      };
      if (Object.keys(touched).length > 0) {
        setErrors(validateRegisterForm(next));
      }
      return next;
    });
  };

  const handleBlur = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors(validateRegisterForm(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setTouched({
      nama: true,
      email: true,
      password: true,
      confirmPassword: true,
      'alamat.jalan': true,
      'alamat.kota': true,
    });

    const validationErrors = validateRegisterForm(form);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) return;

    setSubmitting(true);
    try {
      await register({
        nama: form.nama.trim(),
        email: form.email.trim(),
        password: form.password,
        alamat: {
          jalan: form.alamat.jalan.trim(),
          kota: form.alamat.kota.trim(),
        },
      });
      navigate('/profil', { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, 'Registrasi gagal'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container" style={{ maxWidth: 560 }}>
      <div className="card">
        <div style={{ marginBottom: 18 }}>
          <h1 className="page-title">Register Akun</h1>
          <p className="page-subtitle">
            Form registrasi dengan validasi sisi klien dan state bersarang (<code className="code-inline">alamat.kota</code>).
          </p>
        </div>

        {serverError && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-stack" noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="reg-nama">Nama Lengkap</label>
            <input
              id="reg-nama"
              className={`input ${touched.nama && errors.nama ? 'input-error' : ''}`}
              value={form.nama}
              onChange={(e) => updateField('nama', e.target.value)}
              onBlur={() => handleBlur('nama')}
              placeholder="Minimal 3 karakter"
            />
            {touched.nama && errors.nama && <span className="error-text">{errors.nama}</span>}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              className={`input ${touched.email && errors.email ? 'input-error' : ''}`}
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="contoh@mhs.mdp.ac.id"
            />
            {touched.email && errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-row">
            <div className="field-group">
              <label className="field-label" htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                type="password"
                className={`input ${touched.password && errors.password ? 'input-error' : ''}`}
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                placeholder="Min 6 karakter (huruf & angka)"
              />
              {touched.password && errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="reg-confirm">Konfirmasi Password</label>
              <input
                id="reg-confirm"
                type="password"
                className={`input ${touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}`}
                value={form.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                onBlur={() => handleBlur('confirmPassword')}
                placeholder="Ulangi password"
              />
              {touched.confirmPassword && errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>
          </div>

          <fieldset className="fieldset-nested">
            <legend className="fieldset-legend">Alamat Domisili (State Bersarang)</legend>
            <div className="form-row">
              <div className="field-group">
                <label className="field-label" htmlFor="reg-jalan">alamat.jalan</label>
                <input
                  id="reg-jalan"
                  className={`input ${touched['alamat.jalan'] && errors.alamat?.jalan ? 'input-error' : ''}`}
                  value={form.alamat.jalan}
                  onChange={(e) => updateAlamatField('jalan', e.target.value)}
                  onBlur={() => handleBlur('alamat.jalan')}
                  placeholder="Jl. Merdeka No. 10"
                />
                {touched['alamat.jalan'] && errors.alamat?.jalan && (
                  <span className="error-text">{errors.alamat.jalan}</span>
                )}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="reg-kota">alamat.kota</label>
                <input
                  id="reg-kota"
                  className={`input ${touched['alamat.kota'] && errors.alamat?.kota ? 'input-error' : ''}`}
                  value={form.alamat.kota}
                  onChange={(e) => updateAlamatField('kota', e.target.value)}
                  onBlur={() => handleBlur('alamat.kota')}
                  placeholder="Palembang"
                />
                {touched['alamat.kota'] && errors.alamat?.kota && (
                  <span className="error-text">{errors.alamat.kota}</span>
                )}
              </div>
            </div>
          </fieldset>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <UserPlus size={16} />
            {submitting ? 'Mendaftarkan...' : 'Daftar Sekarang'}
          </button>
        </form>

        <p style={{ marginTop: 16, marginBottom: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Sudah punya akun?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
