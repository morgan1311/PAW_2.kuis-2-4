import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span>
            {import.meta.env.VITE_APP_TITLE || 'Sistem Data Mahasiswa'} &bull; Kuis 2, 3 &amp; Tugas 4 PAW II
          </span>
          <span>
            API Base: <code className="code-inline">{import.meta.env.VITE_API_BASE_URL}</code>
          </span>
        </div>
      </footer>
    </div>
  );
}
