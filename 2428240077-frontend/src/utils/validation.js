const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NIM_REGEX = /^\d{7,12}$/;

/**
 * Validasi sisi klien untuk Form Register (Kuis 3) termasuk state bersarang alamat.
 */
export function validateRegisterForm(values) {
  const errors = {};

  if (!values.nama.trim()) {
    errors.nama = 'Nama lengkap wajib diisi';
  } else if (values.nama.trim().length < 3) {
    errors.nama = 'Nama minimal 3 karakter';
  }

  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Format email tidak valid (contoh: nama@domain.ac.id)';
  }

  if (!values.password) {
    errors.password = 'Password wajib diisi';
  } else if (values.password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(values.password)) {
    errors.password = 'Password harus mengombinasikan huruf dan angka';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Konfirmasi password wajib diisi';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Konfirmasi password tidak cocok';
  }

  const alamatErrors = {};
  if (!values.alamat?.jalan?.trim()) {
    alamatErrors.jalan = 'Alamat jalan wajib diisi';
  } else if (values.alamat.jalan.trim().length < 5) {
    alamatErrors.jalan = 'Alamat jalan minimal 5 karakter';
  }

  if (!values.alamat?.kota?.trim()) {
    alamatErrors.kota = 'Kota wajib diisi';
  } else if (values.alamat.kota.trim().length < 3) {
    alamatErrors.kota = 'Nama kota minimal 3 karakter';
  }

  if (Object.keys(alamatErrors).length > 0) {
    errors.alamat = alamatErrors;
  }

  return errors;
}

/**
 * Validasi sisi klien untuk Form Data Mahasiswa (Kuis 3) dengan state bersarang alamat.
 */
export function validateMahasiswaForm(values) {
  const errors = {};

  if (!values.nama.trim()) {
    errors.nama = 'Nama mahasiswa wajib diisi';
  } else if (values.nama.trim().length < 2) {
    errors.nama = 'Nama minimal 2 karakter';
  }

  if (!values.nim.trim()) {
    errors.nim = 'NIM wajib diisi';
  } else if (!NIM_REGEX.test(values.nim.trim())) {
    errors.nim = 'NIM harus berupa 7 sampai 12 digit angka';
  }

  if (!values.prodiId) {
    errors.prodiId = 'Program studi wajib dipilih';
  }

  const alamatErrors = {};
  if (!values.alamat?.jalan?.trim()) {
    alamatErrors.jalan = 'Nama jalan wajib diisi';
  } else if (values.alamat.jalan.trim().length < 5) {
    alamatErrors.jalan = 'Nama jalan minimal 5 karakter';
  }

  if (!values.alamat?.kota?.trim()) {
    alamatErrors.kota = 'Kota wajib diisi';
  } else if (values.alamat.kota.trim().length < 3) {
    alamatErrors.kota = 'Nama kota minimal 3 karakter';
  }

  if (Object.keys(alamatErrors).length > 0) {
    errors.alamat = alamatErrors;
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};
  if (!values.email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Format email tidak valid';
  }
  if (!values.password) {
    errors.password = 'Password wajib diisi';
  }
  return errors;
}

export function hasErrors(errorObj) {
  return Object.keys(errorObj).length > 0;
}
