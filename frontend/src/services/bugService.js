import api from './api.js';

export const getAllBugs = ({ page = 1, limit = 10, severity = '' }) => {
  const params = { page, limit };
  if (severity) params.severity = severity;
  return api.get('/bugs', { params });
};

export const getBugById = (id) =>
  api.get(`/bugs/${id}`);

export const createBug = ({ title, description, severity, affectedComponent }) =>
  api.post('/bugs', { title, description, severity, affectedComponent });

export const updateBug = (id, { title, description, severity, affectedComponent }) =>
  api.put(`/bugs/${id}`, { title, description, severity, affectedComponent });

export const updateBugStatus = (id, status) =>
  api.patch(`/bugs/${id}/status`, { status });

export const deleteBug = (id) =>
  api.delete(`/bugs/${id}`);

export default {
  getAllBugs,
  getBugById,
  createBug,
  updateBug,
  updateBugStatus,
  deleteBug,
};