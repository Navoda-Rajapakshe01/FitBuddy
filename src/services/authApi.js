// src/services/authApi.js
// Auth-related API calls using DummyJSON as a placeholder backend.
import apiClient from './apiClient';

export const login = async ({ username, password }) => {
  const response = await apiClient.post('/auth/login', { username, password });
  return response.data;
};

export const register = async ({ fullName, email, username, password }) => {
  const [firstName, ...rest] = (fullName || '').trim().split(' ');
  const lastName = rest.join(' ') || 'User';
  const response = await apiClient.post('/users/add', {
    firstName: firstName || username,
    lastName,
    email,
    username,
    password,
  });
  return response.data;
};
