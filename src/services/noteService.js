import apiClient from '../utils/apiClient';

// One named function per backend interaction. UI files import these by
// name and never see the URL strings - that way changing an endpoint
// only touches this file.

export const getAllNotes = () => apiClient.get('/api/notes');

export const getNoteById = (id) => apiClient.get(`/api/notes/${id}`);

export const createNote = (note) => apiClient.post('/api/notes', note);

export const updateNote = (id, note) => apiClient.put(`/api/notes/${id}`, note);

export const deleteNote = (id) => apiClient.delete(`/api/notes/${id}`);
