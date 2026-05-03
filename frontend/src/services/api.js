import axios from 'axios';

const api = axios.create({ baseURL: '/api/v1' });

export const getDoctors = () => api.get('/doctors').then((r) => r.data.data);

export const bookAppointment = (payload) =>
  api.post('/appointments', payload).then((r) => r.data.data);

export const getAppointment = (id) => api.get(`/appointments/${id}`).then((r) => r.data.data);

export const getQueue = (doctorId, date) =>
  api.get(`/queue/${doctorId}`, { params: { date } }).then((r) => r.data.data);

export const callNext = (doctorId, date) =>
  api.post(`/queue/${doctorId}/call-next`, { date }).then((r) => r.data.data);

export const completeAppointment = (doctorId, date) =>
  api.post(`/queue/${doctorId}/complete`, { date }).then((r) => r.data.data);
