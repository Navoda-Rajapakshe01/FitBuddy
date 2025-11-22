// src/services/exerciseApi.js
// Optional Exercise API using API Ninjas. Falls back to static workouts if key is missing.
import axios from 'axios';

const EXERCISE_BASE = 'https://api.api-ninjas.com/v1/exercises';

export const fetchExercises = async () => {
  const apiKey = process.env.EXPO_PUBLIC_API_NINJAS_KEY || process.env.API_NINJAS_KEY;
  if (!apiKey) {
    return [];
  }
  const response = await axios.get(EXERCISE_BASE, {
    params: { type: 'cardio', offset: 0, limit: 8 },
    headers: { 'X-Api-Key': apiKey },
    timeout: 10000,
  });
  return response.data || [];
};
