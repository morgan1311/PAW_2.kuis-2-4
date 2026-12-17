// seed.js
// Mengisi basis data dengan 3 prodi, 25 mahasiswa, dan 2 akun uji (admin & user).
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Prodi = require('./models/prodiModel');
const Mahasiswa = require('./models/mahasiswaModel');
const User = require('./models/userModel');

const NAMA = [
  'Andi', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fitri', 'Gita', 'Hadi', 'Indra', 'Joko',
  'Kiki', 'Lina', 'Maya', 'Nanda', 'Oka', 'Putri', 'Qori', 'Rina', 'Sari', 'Tono',
  'Umar', 'Vina', 'Wawan', 'Yuni', 'Zaki',
];
const KOTA = ['Palembang', 'Indralaya', 'Prabumulih', 'Lubuklinggau'];

async function main() {
  await mongoose.connect(process.env.DB_URI);
  await Mahasiswa.deleteMany({});
  await Prodi.deleteMany({});
  await User.deleteMany({});

  const prodi = await Prodi.insertMany([
    { kode: 'SI', nama: 'Sistem Informasi' },
    { kode: 'TI', nama: 'Teknik Informatika' },
    { kode: 'MI', nama: 'Manajemen Informatika' },
  ]);

  const mahasiswa = NAMA.map((nama, i) => ({
    nama,
    nim: String(2428240001 + i),
    alamat: { jalan: `Jl. Sudirman No. ${i + 1}`, kota: KOTA[i % KOTA.length] },
    prodiId: prodi[i % 3]._id,
  }));
  await Mahasiswa.insertMany(mahasiswa);

  const [adminPassword, userPassword] = await Promise.all([
    bcrypt.hash('admin123', 10),
    bcrypt.hash('user123', 10),
  ]);

  await User.insertMany([
    {
      nama: 'Administrator Kampus',
      email: 'admin@kampus.ac.id',
      password: adminPassword,
      role: 'admin',
      alamat: { jalan: 'Jl. Rajawali No. 14', kota: 'Palembang' },
    },
    {
      nama: 'Mahasiswa Reguler',
      email: 'user@kampus.ac.id',
      password: userPassword,
      role: 'user',
      alamat: { jalan: 'Jl. Merdeka No. 8', kota: 'Indralaya' },
    },
  ]);

  console.log(`Seed selesai: ${prodi.length} prodi, ${mahasiswa.length} mahasiswa, 2 akun (admin & user)`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
