import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="card" style={{ textAlign: 'center', maxWidth: 480, margin: '40px auto' }}>
      <h1 style={{ fontSize: '2.4rem', color: 'var(--primary)' }}>404</h1>
      <h2 style={{ marginTop: 6 }}>Halaman Tidak Ditemukan</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
        Rute yang kamu tuju tidak tersedia di aplikasi ini.
      </p>
      <Link to="/" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
