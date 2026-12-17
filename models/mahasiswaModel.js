const mongoose = require('mongoose');

const alamatSchema = new mongoose.Schema(
  {
    jalan: { type: String, trim: true, default: '' },
    kota: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const mahasiswaSchema = new mongoose.Schema({
  nama: { type: String, required: [true, 'nama wajib diisi'], trim: true },
  nim: { type: String, required: [true, 'nim wajib diisi'], unique: true, trim: true },
  alamat: { type: alamatSchema, default: () => ({ jalan: '', kota: '' }) },
  prodiId: { type: mongoose.Schema.Types.ObjectId, ref: 'Prodi', required: [true, 'prodi wajib dipilih'] },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Mahasiswa', mahasiswaSchema);
