import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit3, Trash2 } from 'lucide-react';
import { deleteMahasiswa, getMahasiswaById } from '@/api/mahasiswaApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function MahasiswaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadDetail() {
      setLoading(true);
      setError('');
      try {
        const res = await getMahasiswaById(id);
        if (active) setData(res);
      } catch (err) {
        if (active) setError(getErrorMessage(err, 'Gagal memuat detail mahasiswa'));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDetail();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!isAdmin || !data) return;
    if (!window.confirm(`Hapus permanen data mahasiswa ${data.nama}?`)) return;
    try {
      await deleteMahasiswa(data._id);
      navigate('/mahasiswa');
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menghapus data'));
    }
  };

  if (loading) {
    return <div className="card">Memuat detail mahasiswa...</div>;
  }

  if (error) {
    return (
      <div className="form-stack">
        <div className="alert alert-error">{error}</div>
        <div>
          <Link to="/mahasiswa" className="btn btn-secondary">
            <ArrowLeft size={16} />
            Kembali ke Daftar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <Link to="/mahasiswa" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} />
          Kembali ke Daftar
        </Link>
      </div>

      <div className="card">
        <div className="page-header" style={{ marginBottom: 18 }}>
          <div>
            <span className="badge badge-primary" style={{ marginBottom: 8 }}>
              {data.prodiId?.kode || '-'} &bull; {data.prodiId?.nama || 'Prodi'}
            </span>
            <h1 className="page-title">{data.nama}</h1>
            <p className="page-subtitle">NIM: {data.nim}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {isAuthenticated && (
              <Link to={`/mahasiswa/${data._id}/edit`} className="btn btn-secondary btn-sm">
                <Edit3 size={14} />
                Edit
              </Link>
            )}
            {isAdmin && (
              <button type="button" onClick={handleDelete} className="btn btn-danger btn-sm">
                <Trash2 size={14} />
                Hapus (Admin)
              </button>
            )}
          </div>
        </div>

        <div className="form-stack" style={{ gap: 12 }}>
          <div style={{ padding: '12px 14px', background: 'var(--surface-muted)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Alamat Lengkap (State Bersarang)</div>
            <div style={{ fontWeight: 600, marginTop: 4 }}>
              {data.alamat?.jalan || '-'}, Kota {data.alamat?.kota || '-'}
            </div>
          </div>

          <div style={{ padding: '12px 14px', background: 'var(--surface-muted)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Terdaftar Pada</div>
            <div style={{ fontWeight: 500, marginTop: 4 }}>
              {data.createdAt ? new Date(data.createdAt).toLocaleString('id-ID') : '-'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
