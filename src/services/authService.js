import apiClient from '../utils/apiClient';

// All auth-related backend calls live here. Components don't talk to
// axios directly - they call these named functions so the UI stays
// focused on UI concerns.

export const registerUser = (data) =>
  apiClient.post('/api/auth/register', data);

export const loginUser = (credentials) =>
  apiClient.post('/api/auth/login', credentials);

export const forgotPassword = (email) =>
  apiClient.post('/api/auth/forgot-password', { email });

export const resetPassword = ({ token, password }) =>
  apiClient.post('/api/auth/reset-password', { token, password });

export const logoutUser = () =>
  apiClient.post('/api/auth/logout').catch(() => null);
