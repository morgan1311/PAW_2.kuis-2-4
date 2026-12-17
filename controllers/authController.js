const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { errorHttp } = require('../middlewares/errorHandler');

function signToken(user) {
  return jwt.sign(
    {
      id: user._id.toString(),
      nama: user.nama,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

function sanitizeUser(user) {
  return {
    id: user._id,
    nama: user.nama,
    email: user.email,
    role: user.role,
    alamat: user.alamat || { jalan: '', kota: '' },
    createdAt: user.createdAt,
  };
}

exports.register = async (req, res) => {
  const { nama, email, password, alamat } = req.body;

  if (!nama || !String(nama).trim()) {
    throw errorHttp(400, 'Nama wajib diisi');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    throw errorHttp(400, 'Format email tidak valid');
  }
  if (!password || String(password).length < 6) {
    throw errorHttp(400, 'Password minimal 6 karakter');
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw errorHttp(409, 'Email sudah terdaftar');
  }

  const hashedPassword = await bcrypt.hash(String(password), 10);
  const user = await User.create({
    nama: String(nama).trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: 'user',
    alamat: {
      jalan: alamat?.jalan ? String(alamat.jalan).trim() : '',
      kota: alamat?.kota ? String(alamat.kota).trim() : '',
    },
  });

  const token = signToken(user);
  res.status(201).json({
    message: 'Registrasi berhasil',
    token,
    user: sanitizeUser(user),
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw errorHttp(400, 'Email dan password wajib diisi');
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user) {
    throw errorHttp(401, 'Email atau password salah');
  }

  const cocok = await bcrypt.compare(String(password), user.password);
  if (!cocok) {
    throw errorHttp(401, 'Email atau password salah');
  }

  const token = signToken(user);
  res.json({
    message: 'Login berhasil',
    token,
    user: sanitizeUser(user),
  });
};

exports.me = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) {
    throw errorHttp(404, 'Pengguna tidak ditemukan');
  }
  res.json({ user: sanitizeUser(user) });
};
