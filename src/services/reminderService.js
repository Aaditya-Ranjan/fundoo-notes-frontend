import apiClient from '../utils/apiClient';

// Reminders are stored on the note itself - these helpers wrap the
// note endpoints that manage that field.

export const getReminderNotes = () => apiClient.get('/api/notes/reminders');

export const setReminder = (noteId, reminderAt) =>
  apiClient.put(`/api/notes/${noteId}/reminder`, { reminderAt });

export const clearReminder = (noteId) =>
  apiClient.delete(`/api/notes/${noteId}/reminder`);
