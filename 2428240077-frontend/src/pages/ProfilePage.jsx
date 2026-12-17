import { useEffect, useState } from 'react';
import { KeyRound, RefreshCw, ShieldCheck, User } from 'lucide-react';
import { getMeApi } from '@/api/authApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
  const { user, token, isAdmin } = useAuth();
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getMeApi();
      setProfile(res.user);
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mengambil profil dari /auth/me'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profil Pengguna (Wajib Login)</h1>
          <p className="page-subtitle">
            Data diambil dari <code className="code-inline">GET /auth/me</code> dengan header JWT dari interceptor Axios.
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={fetchProfile} disabled={loading}>
          <RefreshCw size={14} />
          Refresh /auth/me
        </button>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 16 }}>
          <span>{error}</span>
        </div>
      )}

      <div className="card form-stack">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="stat-icon">
              {isAdmin ? <ShieldCheck size={22} /> : <User size={22} />}
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>{profile?.nama || '-'}</h2>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{profile?.email || '-'}</div>
            </div>
          </div>
          <span className={`badge ${isAdmin ? 'badge-admin' : 'badge-user'}`}>
            ROLE: {profile?.role?.toUpperCase() || '-'}
          </span>
        </div>

        <div className="form-row">
          <div style={{ padding: 12, background: 'var(--surface-muted)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Alamat (Jalan)</div>
            <div style={{ fontWeight: 600, marginTop: 2 }}>{profile?.alamat?.jalan || '-'}</div>
          </div>
          <div style={{ padding: 12, background: 'var(--surface-muted)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Alamat (Kota)</div>
            <div style={{ fontWeight: 600, marginTop: 2 }}>{profile?.alamat?.kota || '-'}</div>
          </div>
        </div>

        <div className={`alert ${isAdmin ? 'alert-info' : 'alert-warning'}`}>
          <div>
            <strong>Hak Akses CRUD:</strong>{' '}
            {isAdmin
              ? 'Sebagai ADMIN, kamu memiliki akses penuh: Lihat (GET), Tambah (POST), Ubah (PUT), dan Hapus (DELETE).'
              : 'Sebagai USER, kamu dapat Melihat (GET), Menambah (POST), dan Mengubah (PUT), namun tombol Hapus (DELETE) dibatasi khusus ADMIN.'}
          </div>
        </div>

        <div style={{ padding: 12, background: 'var(--surface-muted)', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'var(--text-subtle)', marginBottom: 6 }}>
            <KeyRound size={14} />
            JWT Token Aktif di localStorage (dikirim otomatis oleh Axios)
          </div>
          <code
            style={{
              display: 'block',
              wordBreak: 'break-all',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            }}
          >
            {token || '-'}
          </code>
        </div>
      </div>
    </div>
  );
}
