import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Eye, Plus, Search, ShieldAlert, Trash2 } from 'lucide-react';
import { deleteMahasiswa, getMahasiswaList } from '@/api/mahasiswaApi';
import { getProdiList } from '@/api/prodiApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function MahasiswaListPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [prodiList, setProdiList] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [filters, setFilters] = useState({ q: '', kota: '', prodi: '', sort: '-createdAt', page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    getProdiList()
      .then((res) => setProdiList(Array.isArray(res) ? res : []))
      .catch(() => {});
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: filters.page,
        limit: 8,
        sort: filters.sort,
      };
      if (filters.q.trim()) params.q = filters.q.trim();
      if (filters.kota.trim()) params.kota = filters.kota.trim();
      if (filters.prodi) params.prodi = filters.prodi;

      const res = await getMahasiswaList(params);
      setItems(res.data || []);
      setMeta({
        page: res.page || 1,
        totalPages: res.totalPages || 1,
        total: res.total || 0,
      });
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mengambil data mahasiswa'));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value, page: 1 }));
  };

  const handleDelete = async (mhs) => {
    if (!isAdmin) return;
    if (!window.confirm(`Yakin ingin menghapus mahasiswa "${mhs.nama}" (${mhs.nim})?`)) return;

    setError('');
    setFeedback('');
    try {
      await deleteMahasiswa(mhs._id);
      setFeedback(`Data mahasiswa ${mhs.nama} berhasil dihapus.`);
      await fetchData();
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menghapus mahasiswa'));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Data Mahasiswa</h1>
          <p className="page-subtitle">
            Menampilkan data dari API Tugas 3/UTS (<code className="code-inline">GET /mahasiswa</code>) dengan filter &amp; pagination.
          </p>
        </div>
        <Link to="/mahasiswa/tambah" className="btn btn-primary">
          <Plus size={16} />
          Tambah Mahasiswa
        </Link>
      </div>

      {isAuthenticated && !isAdmin && (
        <div className="alert alert-info" style={{ marginBottom: 16 }}>
          <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            Kamu login sebagai <strong>user</strong>. Kamu dapat menambah dan mengubah data, sedangkan tombol{' '}
            <strong>Hapus</strong> hanya aktif untuk akun <strong>admin</strong>.
          </span>
        </div>
      )}

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 16 }}>
          <span>{error}</span>
        </div>
      )}
      {feedback && (
        <div className="alert alert-success" style={{ marginBottom: 16 }}>
          <span>{feedback}</span>
        </div>
      )}

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="search-box" style={{ position: 'relative' }}>
            <input
              type="text"
              className="input"
              style={{ width: '100%', paddingLeft: 34 }}
              placeholder="Cari nama, NIM, atau kota..."
              value={filters.q}
              onChange={(e) => handleFilterChange('q', e.target.value)}
            />
            <Search
              size={15}
              style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-subtle)' }}
            />
          </div>

          <input
            type="text"
            className="input"
            placeholder="Filter kota (mis. Palembang)"
            value={filters.kota}
            onChange={(e) => handleFilterChange('kota', e.target.value)}
          />

          <select
            className="select"
            value={filters.prodi}
            onChange={(e) => handleFilterChange('prodi', e.target.value)}
          >
            <option value="">Semua Prodi</option>
            {prodiList.map((p) => (
              <option key={p._id} value={p.kode}>
                {p.kode} - {p.nama}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={filters.sort}
            onChange={(e) => handleFilterChange('sort', e.target.value)}
          >
            <option value="-createdAt">Terbaru</option>
            <option value="nama">Nama (A-Z)</option>
            <option value="-nama">Nama (Z-A)</option>
            <option value="nim">NIM (Naik)</option>
            <option value="-nim">NIM (Turun)</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>NIM</th>
              <th>Nama</th>
              <th>Prodi</th>
              <th>Alamat (Jalan &amp; Kota)</th>
              <th style={{ width: 230 }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
                  Memuat data mahasiswa...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: 28, color: 'var(--text-muted)' }}>
                  Tidak ada data mahasiswa yang cocok.
                </td>
              </tr>
            ) : (
              items.map((m) => (
                <tr key={m._id}>
                  <td style={{ fontWeight: 600 }}>{m.nim}</td>
                  <td>{m.nama}</td>
                  <td>
                    <span className="badge badge-primary">
                      {m.prodiId?.kode || '-'} {m.prodiId?.nama ? `(${m.prodiId.nama})` : ''}
                    </span>
                  </td>
                  <td>
                    <div>{m.alamat?.jalan || '-'}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                      Kota: <strong>{m.alamat?.kota || '-'}</strong>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <Link to={`/mahasiswa/${m._id}`} className="btn btn-secondary btn-sm">
                        <Eye size={14} />
                        Detail
                      </Link>
                      {isAuthenticated && (
                        <Link to={`/mahasiswa/${m._id}/edit`} className="btn btn-secondary btn-sm">
                          <Edit3 size={14} />
                          Edit
                        </Link>
                      )}
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleDelete(m)}
                          className="btn btn-ghost-danger btn-sm"
                        >
                          <Trash2 size={14} />
                          Hapus
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Total <strong>{meta.total}</strong> data &bull; Halaman <strong>{meta.page}</strong> dari{' '}
          <strong>{Math.max(meta.totalPages, 1)}</strong>
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filters.page <= 1 || loading}
            onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
          >
            Sebelumnya
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filters.page >= meta.totalPages || loading}
            onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
          >
            Berikutnya
          </button>
        </div>
      </div>
    </div>
  );
}
