import apiClient from '../utils/apiClient';

// ---------------- basic CRUD ----------------

export const getAllNotes = () => apiClient.get('/api/notes');
export const getNoteById = (id) => apiClient.get(`/api/notes/${id}`);
export const createNote = (note) => apiClient.post('/api/notes', note);
export const updateNote = (id, note) => apiClient.put(`/api/notes/${id}`, note);
export const deleteNote = (id) => apiClient.delete(`/api/notes/${id}`);

// ---------------- per-note actions ----------------

export const pinNote = (id) => apiClient.put(`/api/notes/${id}/pin`);
export const unpinNote = (id) => apiClient.put(`/api/notes/${id}/unpin`);
export const archiveNote = (id) => apiClient.put(`/api/notes/${id}/archive`);
export const unarchiveNote = (id) => apiClient.put(`/api/notes/${id}/unarchive`);
export const trashNote = (id) => apiClient.put(`/api/notes/${id}/trash`);
export const restoreNote = (id) => apiClient.put(`/api/notes/${id}/restore`);

// togglers - try the matching endpoint based on current state, with a
// soft fallback that just PUTs the inverse so a UI can stay simple.
export const togglePin = (note) =>
  note.pinned ? unpinNote(note.id) : pinNote(note.id);

export const toggleArchive = (note) =>
  note.archived ? unarchiveNote(note.id) : archiveNote(note.id);

// ---------------- filtered lists ----------------

export const getArchivedNotes = () => apiClient.get('/api/notes/archived');
export const getTrashedNotes = () => apiClient.get('/api/notes/trash');
