import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { createProdi, deleteProdi, getProdiList } from '@/api/prodiApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { useAuth } from '@/context/AuthContext';

export default function ProdiPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({ kode: '', nama: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchProdi = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProdiList();
      setProdiList(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal memuat daftar prodi'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProdi();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const errs = {};
    if (!form.kode.trim()) errs.kode = 'Kode prodi wajib diisi';
    else if (form.kode.trim().length < 2) errs.kode = 'Kode minimal 2 huruf';
    if (!form.nama.trim()) errs.nama = 'Nama prodi wajib diisi';
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await createProdi({ kode: form.kode.trim().toUpperCase(), nama: form.nama.trim() });
      setForm({ kode: '', nama: '' });
      setSuccess('Program studi berhasil ditambahkan');
      await fetchProdi();
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menambah prodi'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (prodi) => {
    if (!window.confirm(`Hapus prodi ${prodi.kode} - ${prodi.nama}?`)) return;
    setError('');
    setSuccess('');
    try {
      await deleteProdi(prodi._id);
      setSuccess(`Prodi ${prodi.kode} berhasil dihapus`);
      await fetchProdi();
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menghapus prodi'));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Program Studi</h1>
          <p className="page-subtitle">Daftar program studi dari endpoint <code className="code-inline">GET /prodi</code>.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 16 }}>
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="alert alert-success" style={{ marginBottom: 16 }}>
          <span>{success}</span>
        </div>
      )}

      <div className="grid-2">
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Daftar Prodi</h2>
          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Memuat data prodi...</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Kode</th>
                    <th>Nama Program Studi</th>
                    {isAdmin && <th style={{ width: 90 }}>Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {prodiList.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <span className="badge badge-primary">{p.kode}</span>
                      </td>
                      <td>{p.nama}</td>
                      {isAdmin && (
                        <td>
                          <button
                            type="button"
                            onClick={() => handleDelete(p)}
                            className="btn btn-ghost-danger btn-sm"
                          >
                            <Trash2 size={14} />
                            Hapus
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Tambah Program Studi</h2>
          {!isAuthenticated ? (
            <div className="alert alert-info">
              <span>Silakan login terlebih dahulu untuk menambahkan Program Studi baru.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-stack" noValidate>
              <div className="field-group">
                <label className="field-label" htmlFor="kode-prodi">Kode Prodi</label>
                <input
                  id="kode-prodi"
                  className={`input ${formErrors.kode ? 'input-error' : ''}`}
                  value={form.kode}
                  onChange={(e) => setForm((prev) => ({ ...prev, kode: e.target.value.toUpperCase() }))}
                  placeholder="Contoh: BD"
                />
                {formErrors.kode && <span className="error-text">{formErrors.kode}</span>}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="nama-prodi">Nama Program Studi</label>
                <input
                  id="nama-prodi"
                  className={`input ${formErrors.nama ? 'input-error' : ''}`}
                  value={form.nama}
                  onChange={(e) => setForm((prev) => ({ ...prev, nama: e.target.value }))}
                  placeholder="Contoh: Bisnis Digital"
                />
                {formErrors.nama && <span className="error-text">{formErrors.nama}</span>}
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Plus size={16} />
                {submitting ? 'Menyimpan...' : 'Simpan Prodi'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
