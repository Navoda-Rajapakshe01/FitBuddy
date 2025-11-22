// src/services/tipsApi.js
// Fetches wellness tips (health-related) with API Ninjas health quotes as primary, DummyJSON as fallback.
import apiClient from './apiClient';
import axios from 'axios';

const NINJAS_QUOTES_URL = 'https://api.api-ninjas.com/v1/quotes';

export const fetchTips = async () => {
  const apiKey = process.env.EXPO_PUBLIC_API_NINJAS_KEY || process.env.API_NINJAS_KEY;
  if (apiKey) {
    try {
      const response = await axios.get(NINJAS_QUOTES_URL, {
        params: { category: 'health' },
        headers: { 'X-Api-Key': apiKey },
        timeout: 8000,
      });
      if (response.data?.length) return response.data;
    } catch (_e) {
      // fallthrough to dummyjson
    }
  }
  const response = await apiClient.get('/quotes?limit=20');
  return response.data?.quotes || [];
};
