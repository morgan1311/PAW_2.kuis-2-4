require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const authRoutes = require('./routes/authRoutes');
const mahasiswaRoutes = require('./routes/mahasiswaRoutes');
const prodiRoutes = require('./routes/prodiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Server Express.js berjalan!',
    endpoints: ['/auth/register', '/auth/login', '/auth/me', '/prodi', '/mahasiswa'],
  });
});

app.use('/auth', authRoutes);
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/prodi', prodiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  mongoose
    .connect(process.env.DB_URI)
    .then(() => {
      console.log('Terhubung ke MongoDB');
      app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
    })
    .catch((err) => {
      console.error('Gagal terhubung:', err.message);
      process.exit(1);
    });
}

module.exports = app;
