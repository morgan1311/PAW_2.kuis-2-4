const mongoose = require('mongoose');

const alamatUserSchema = new mongoose.Schema(
  {
    jalan: { type: String, trim: true, default: '' },
    kota: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema({
  nama: { type: String, required: [true, 'Nama wajib diisi'], trim: true },
  email: {
    type: String,
    required: [true, 'Email wajib diisi'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: [true, 'Password wajib diisi'], minlength: 6 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  alamat: { type: alamatUserSchema, default: () => ({ jalan: '', kota: '' }) },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
