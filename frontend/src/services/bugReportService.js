import api from './api.js';

export const addToMyReport = ({ bugId, notes = '', severity = '' }) => {
  const body = { bugId };
  if (notes) body.notes = notes;
  if (severity) body.severity = severity;
  return api.post('/bug-reports', body);
};

export const updateMyReport = (id, { notes, status }) =>
  api.put(`/bug-reports/${id}`, { notes, status });

export const removeFromMyReport = (id) =>
  api.delete(`/bug-reports/${id}`);

export default {
  addToMyReport,
  updateMyReport,
  removeFromMyReport,
};