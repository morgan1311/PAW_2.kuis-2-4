import axiosInstance from './axiosInstance';

export async function loginApi(credentials) {
  const { data } = await axiosInstance.post('/auth/login', credentials);
  return data;
}

export async function registerApi(payload) {
  const { data } = await axiosInstance.post('/auth/register', payload);
  return data;
}

export async function getMeApi() {
  const { data } = await axiosInstance.get('/auth/me');
  return data;
}
