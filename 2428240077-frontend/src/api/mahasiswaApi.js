import axiosInstance from './axiosInstance';

export async function getMahasiswaList(params = {}) {
  const { data } = await axiosInstance.get('/mahasiswa', { params });
  return data;
}

export async function getMahasiswaById(id) {
  const { data } = await axiosInstance.get(`/mahasiswa/${id}`);
  return data;
}

export async function createMahasiswa(payload) {
  const { data } = await axiosInstance.post('/mahasiswa', payload);
  return data;
}

export async function updateMahasiswa(id, payload) {
  const { data } = await axiosInstance.put(`/mahasiswa/${id}`, payload);
  return data;
}

export async function deleteMahasiswa(id) {
  await axiosInstance.delete(`/mahasiswa/${id}`);
}
