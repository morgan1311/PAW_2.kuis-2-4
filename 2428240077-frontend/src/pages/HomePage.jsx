import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Lock, ShieldCheck, Users } from 'lucide-react';
import { getMahasiswaList } from '@/api/mahasiswaApi';
import { getProdiList } from '@/api/prodiApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
  const { isAuthenticated, user, isAdmin } = useAuth();
  const [stats, setStats] = useState({ totalMahasiswa: 0, totalProdi: 0 });
  const [recentMahasiswa, setRecentMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadSummary() {
      setLoading(true);
      setError('');
      try {
        const [mhsRes, prodiRes] = await Promise.all([
          getMahasiswaList({ limit: 5, page: 1, sort: '-createdAt' }),
          getProdiList(),
        ]);
        if (!active) return;
        setStats({
          totalMahasiswa: mhsRes.total ?? mhsRes.data?.length ?? 0,
          totalProdi: Array.isArray(prodiRes) ? prodiRes.length : 0,
        });
        setRecentMahasiswa(mhsRes.data || []);
      } catch (err) {
        if (active) setError(getErrorMessage(err, 'Gagal memuat ringkasan dari API'));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadSummary();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Akademik</h1>
          <p className="page-subtitle">
            Frontend React + Vite terhubung ke RESTful API Tugas 3/UTS dengan Axios &amp; JWT.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/mahasiswa" className="btn btn-secondary">
            Lihat Semua Mahasiswa
          </Link>
          <Link to="/mahasiswa/tambah" className="btn btn-primary">
            + Tambah Mahasiswa
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 20 }}>
          <span>{error}</span>
        </div>
      )}

      <div className="grid-stats">
        <div className="card stat-card">
          <div>
            <div className="stat-label">Total Mahasiswa</div>
            <div className="stat-value">{loading ? '...' : stats.totalMahasiswa}</div>
          </div>
          <div className="stat-icon">
            <Users size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">Program Studi</div>
            <div className="stat-value">{loading ? '...' : stats.totalProdi}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <BookOpen size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">Status Autentikasi</div>
            <div className="stat-value" style={{ fontSize: '1.2rem' }}>
              {isAuthenticated ? `${user.nama} (${user.role})` : 'Belum Login'}
            </div>
          </div>
          <div
            className="stat-icon"
            style={{
              background: isAdmin ? 'var(--admin-soft)' : 'var(--warning-soft)',
              color: isAdmin ? 'var(--admin)' : 'var(--warning)',
            }}
          >
            {isAuthenticated ? <ShieldCheck size={22} /> : <Lock size={22} />}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: '1.1rem' }}>Mahasiswa Terbaru dari API</h2>
            <Link to="/mahasiswa" style={{ color: 'var(--primary)', fontSize: '0.88rem', fontWeight: 600 }}>
              Selengkapnya <ArrowRight size={14} style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>

          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Memuat data...</p>
          ) : recentMahasiswa.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Belum ada data mahasiswa.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>NIM</th>
                    <th>Nama</th>
                    <th>Prodi</th>
                    <th>Kota</th>
                  </tr>
                </thead>
                <tbody>
                  {recentMahasiswa.map((m) => (
                    <tr key={m._id}>
                      <td>
                        <Link to={`/mahasiswa/${m._id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                          {m.nim}
                        </Link>
                      </td>
                      <td>{m.nama}</td>
                      <td>
                        <span className="badge badge-primary">{m.prodiId?.kode || '-'}</span>
                      </td>
                      <td>{m.alamat?.kota || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Cakupan Kuis &amp; Tugas</h2>
          <div className="form-stack" style={{ gap: 12 }}>
            <div className="alert alert-info">
              <div>
                <strong>Kuis 2 – Build Tools (Vite):</strong> Struktur folder modular, React Router, konfigurasi{' '}
                <code className="code-inline">.env</code> (<code className="code-inline">VITE_API_BASE_URL</code>), proxy{' '}
                <code className="code-inline">vite.config.js</code>, dan konsumsi data API.
              </div>
            </div>
            <div className="alert alert-success">
              <div>
                <strong>Kuis 3 – Form &amp; Validasi:</strong> Form Register dan Form Data Mahasiswa dengan validasi sisi klien serta state bersarang (<code className="code-inline">alamat.jalan</code> &amp; <code className="code-inline">alamat.kota</code>).
              </div>
            </div>
            <div className="alert alert-warning">
              <div>
                <strong>Tugas 4 – Axios &amp; JWT:</strong> Login JWT, interceptor Axios untuk mengirim header{' '}
                <code className="code-inline">Authorization: Bearer</code>, proteksi rute wajib login, dan CRUD lengkap (hapus khusus <strong>admin</strong>).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
