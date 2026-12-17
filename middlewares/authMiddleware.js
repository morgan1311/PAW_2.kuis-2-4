const jwt = require('jsonwebtoken');

/**
 * Memverifikasi token JWT dari header Authorization: Bearer <token>.
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Token tidak ditemukan. Silakan login terlebih dahulu.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    const msg = err.name === 'TokenExpiredError'
      ? 'Sesi login telah berakhir. Silakan login ulang.'
      : 'Token tidak valid.';
    return res.status(401).json({ message: msg });
  }
}

/**
 * Membatasi akses hanya untuk role tertentu (misalnya admin).
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Akses ditolak. Tindakan ini khusus untuk admin.',
      });
    }
    return next();
  };
}

module.exports = { authenticateToken, requireRole };
