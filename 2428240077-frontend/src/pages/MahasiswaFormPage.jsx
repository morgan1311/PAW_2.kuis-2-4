import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { createMahasiswa, getMahasiswaById, updateMahasiswa } from '@/api/mahasiswaApi';
import { getProdiList } from '@/api/prodiApi';
import { getErrorMessage } from '@/api/axiosInstance';
import { hasErrors, validateMahasiswaForm } from '@/utils/validation';

const INITIAL_FORM = {
  nama: '',
  nim: '',
  prodiId: '',
  alamat: {
    jalan: '',
    kota: '',
  },
};

export default function MahasiswaFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [prodiList, setProdiList] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const prodis = await getProdiList();
        if (!active) return;
        setProdiList(Array.isArray(prodis) ? prodis : []);

        if (isEdit) {
          const mhs = await getMahasiswaById(id);
          if (!active) return;
          setForm({
            nama: mhs.nama || '',
            nim: mhs.nim || '',
            prodiId: mhs.prodiId?._id || mhs.prodiId || '',
            alamat: {
              jalan: mhs.alamat?.jalan || '',
              kota: mhs.alamat?.kota || '',
            },
          });
        }
      } catch (err) {
        if (active) setServerError(getErrorMessage(err, 'Gagal memuat data awal formulir'));
      } finally {
        if (active) setLoading(false);
      }
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, [id, isEdit]);

  const updateField = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (Object.keys(touched).length > 0) {
        setErrors(validateMahasiswaForm(next));
      }
      return next;
    });
  };

  // Handler khusus state bersarang (alamat.jalan dan alamat.kota)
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
        setErrors(validateMahasiswaForm(next));
      }
      return next;
    });
  };

  const handleBlur = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors(validateMahasiswaForm(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setTouched({ nama: true, nim: true, prodiId: true, 'alamat.jalan': true, 'alamat.kota': true });

    const validationErrors = validateMahasiswaForm(form);
    setErrors(validationErrors);
    if (hasErrors(validationErrors)) return;

    const payload = {
      nama: form.nama.trim(),
      nim: form.nim.trim(),
      prodiId: form.prodiId,
      alamat: {
        jalan: form.alamat.jalan.trim(),
        kota: form.alamat.kota.trim(),
      },
    };

    setSubmitting(true);
    try {
      if (isEdit) {
        await updateMahasiswa(id, payload);
      } else {
        await createMahasiswa(payload);
      }
      navigate('/mahasiswa');
    } catch (err) {
      setServerError(getErrorMessage(err, 'Gagal menyimpan data mahasiswa'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="card">Memuat formulir mahasiswa...</div>;
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <div style={{ marginBottom: 16 }}>
        <Link to="/mahasiswa" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} />
          Kembali ke Daftar
        </Link>
      </div>

      <div className="card">
        <div style={{ marginBottom: 18 }}>
          <h1 className="page-title">{isEdit ? 'Edit Data Mahasiswa' : 'Tambah Data Mahasiswa'}</h1>
          <p className="page-subtitle">
            Form data dengan validasi sisi klien dan state bersarang (<code className="code-inline">alamat.jalan</code>,{' '}
            <code className="code-inline">alamat.kota</code>).
          </p>
        </div>

        {serverError && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-stack" noValidate>
          <div className="form-row">
            <div className="field-group">
              <label className="field-label" htmlFor="mhs-nama">Nama Mahasiswa</label>
              <input
                id="mhs-nama"
                className={`input ${touched.nama && errors.nama ? 'input-error' : ''}`}
                value={form.nama}
                onChange={(e) => updateField('nama', e.target.value)}
                onBlur={() => handleBlur('nama')}
                placeholder="Contoh: Felicia Carita"
              />
              {touched.nama && errors.nama && <span className="error-text">{errors.nama}</span>}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="mhs-nim">NIM</label>
              <input
                id="mhs-nim"
                className={`input ${touched.nim && errors.nim ? 'input-error' : ''}`}
                value={form.nim}
                onChange={(e) => updateField('nim', e.target.value)}
                onBlur={() => handleBlur('nim')}
                placeholder="Contoh: 2428240077"
              />
              {touched.nim && errors.nim && <span className="error-text">{errors.nim}</span>}
            </div>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="mhs-prodi">Program Studi</label>
            <select
              id="mhs-prodi"
              className={`select ${touched.prodiId && errors.prodiId ? 'input-error' : ''}`}
              value={form.prodiId}
              onChange={(e) => updateField('prodiId', e.target.value)}
              onBlur={() => handleBlur('prodiId')}
            >
              <option value="">-- Pilih Program Studi --</option>
              {prodiList.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.kode} - {p.nama}
                </option>
              ))}
            </select>
            {touched.prodiId && errors.prodiId && <span className="error-text">{errors.prodiId}</span>}
          </div>

          <fieldset className="fieldset-nested">
            <legend className="fieldset-legend">Alamat (State Bersarang)</legend>
            <div className="form-row">
              <div className="field-group">
                <label className="field-label" htmlFor="mhs-jalan">alamat.jalan</label>
                <input
                  id="mhs-jalan"
                  className={`input ${touched['alamat.jalan'] && errors.alamat?.jalan ? 'input-error' : ''}`}
                  value={form.alamat.jalan}
                  onChange={(e) => updateAlamatField('jalan', e.target.value)}
                  onBlur={() => handleBlur('alamat.jalan')}
                  placeholder="Contoh: Jl. Rajawali No. 14"
                />
                {touched['alamat.jalan'] && errors.alamat?.jalan && (
                  <span className="error-text">{errors.alamat.jalan}</span>
                )}
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="mhs-kota">alamat.kota</label>
                <input
                  id="mhs-kota"
                  className={`input ${touched['alamat.kota'] && errors.alamat?.kota ? 'input-error' : ''}`}
                  value={form.alamat.kota}
                  onChange={(e) => updateAlamatField('kota', e.target.value)}
                  onBlur={() => handleBlur('alamat.kota')}
                  placeholder="Contoh: Palembang"
                />
                {touched['alamat.kota'] && errors.alamat?.kota && (
                  <span className="error-text">{errors.alamat.kota}</span>
                )}
              </div>
            </div>
          </fieldset>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <Link to="/mahasiswa" className="btn btn-secondary">
              Batal
            </Link>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Save size={16} />
              {submitting ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Simpan Mahasiswa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
