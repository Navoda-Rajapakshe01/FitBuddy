// src/services/apiClient.js
// Axios instance configured for DummyJSON endpoints.
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL || 'https://dummyjson.com',
  timeout: 10000,
});

export default apiClient;
