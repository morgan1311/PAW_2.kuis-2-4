const Prodi = require('../models/prodiModel');
const { errorHttp } = require('../middlewares/errorHandler');

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

exports.getAll = async (req, res) => {
  const list = await Prodi.find().sort({ kode: 1 });
  res.json(list);
};

exports.update = async (req, res) => {
  const data = await Prodi.findByIdAndUpdate(
    req.params.id,
    req.body,
    { returnDocument: 'after', runValidators: true }
  );
  if (!data) throw errorHttp(404, 'Prodi tidak ditemukan');
  res.json(data);
};

exports.remove = async (req, res) => {
  const data = await Prodi.findByIdAndDelete(req.params.id);
  if (!data) throw errorHttp(404, 'Prodi tidak ditemukan');
  res.status(204).send();
};
