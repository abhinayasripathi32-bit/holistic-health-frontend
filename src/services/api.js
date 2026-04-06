import axios from 'axios';

// ✅ IMPORTANT FIX
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL + '/api'
});

// Users
export const registerUser = (data) => API.post('/users/register', data);
export const loginUser = (data) => API.post('/users/login', data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);

// BMI
export const saveBmi = (data) => API.post('/bmi/save', data);
export const getBmiHistory = (userId) => API.get(`/bmi/${userId}`);
export const deleteBmi = (id) => API.delete(`/bmi/${id}`);
export const updateBmi = (id, data) => API.put(`/bmi/${id}`, data);

// Water
export const logWater = (data) => API.post('/water/log', data);
export const getTodayWater = (userId) => API.get(`/water/${userId}/today`);
export const deleteWater = (id) => API.delete(`/water/${id}`);

// Sleep
export const logSleep = (data) => API.post('/sleep/log', data);
export const getSleepHistory = (userId) => API.get(`/sleep/${userId}`);
export const getWeekSleep = (userId) => API.get(`/sleep/${userId}/week`);
export const deleteSleep = (id) => API.delete(`/sleep/${id}`);
export const updateSleep = (id, data) => API.put(`/sleep/${id}`, data);

// Steps
export const logSteps = (data) => API.post('/steps/log', data);
export const getTodaySteps = (userId) => API.get(`/steps/${userId}/today`);
export const getStepHistory = (userId) => API.get(`/steps/${userId}/history`);
export const deleteStep = (id) => API.delete(`/steps/${id}`);
export const updateStep = (id, data) => API.put(`/steps/${id}`, data);

// Calories
export const logCalorie = (data) => API.post('/calories/log', data);
export const getTodayCalories = (userId) => API.get(`/calories/${userId}/today`);
export const deleteCalorie = (id) => API.delete(`/calories/${id}`);
export const updateCalorie = (id, data) => API.put(`/calories/${id}`, data);

// Weight
export const logWeight = (data) => API.post('/weight/log', data);
export const getWeightHistory = (userId) => API.get(`/weight/${userId}/history`);
export const deleteWeight = (id) => API.delete(`/weight/${id}`);
export const updateWeight = (id, data) => API.put(`/weight/${id}`, data);

// Workout
export const logWorkout = (data) => API.post('/workout/log', data);
export const getTodayWorkouts = (userId) => API.get(`/workout/${userId}/today`);
export const getWorkoutHistory = (userId) => API.get(`/workout/${userId}/history`);
export const deleteWorkout = (id) => API.delete(`/workout/${id}`);
export const updateWorkout = (id, data) => API.put(`/workout/${id}`, data);

// Mood
export const logMood = (data) => API.post('/mood/log', data);
export const getMoodHistory = (userId) => API.get(`/mood/${userId}`);
export const deleteMood = (id) => API.delete(`/mood/${id}`);
export const updateMood = (id, data) => API.put(`/mood/${id}`, data);

export default API;