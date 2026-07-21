import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export const checkVoucher = async ({ flightNumber, date }) => {
  const { data } = await api.post('/check', { flightNumber, date });
  return data;
};

export const generateVouchers = async (voucherData) => {
  const { data } = await api.post('/generate', voucherData);
  return data;
};

export default api;
