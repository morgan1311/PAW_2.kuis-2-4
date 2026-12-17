import axiosInstance from './axiosInstance';

export async function getProdiList() {
  const { data } = await axiosInstance.get('/prodi');
  return data;
}

export async function createProdi(payload) {
  const { data } = await axiosInstance.post('/prodi', payload);
  return data;
}

export async function deleteProdi(id) {
  await axiosInstance.delete(`/prodi/${id}`);
}
