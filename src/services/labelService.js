import apiClient from '../utils/apiClient';

export const getLabels = () => apiClient.get('/api/labels');

export const createLabel = (name) => apiClient.post('/api/labels', { name });

export const updateLabel = (id, name) => apiClient.put(`/api/labels/${id}`, { name });

export const deleteLabel = (id) => apiClient.delete(`/api/labels/${id}`);

export const getNotesByLabel = (labelId) =>
  apiClient.get(`/api/labels/${labelId}/notes`);

export const addLabelToNote = (noteId, labelId) =>
  apiClient.post(`/api/notes/${noteId}/labels/${labelId}`);

export const removeLabelFromNote = (noteId, labelId) =>
  apiClient.delete(`/api/notes/${noteId}/labels/${labelId}`);
