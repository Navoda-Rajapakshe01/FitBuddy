// src/utils/validation.js
// Reusable validators for auth flows.
export const isEmailValid = (email = '') => /\S+@\S+\.\S+/.test(email.trim());

export const validateLogin = ({ username, password }) => {
  const errors = {};
  if (!username?.trim()) errors.username = 'Username is required';
  if (!password) errors.password = 'Password is required';
  if (password && password.length < 6) errors.password = 'Password must be at least 6 characters';
  return errors;
};

export const validateRegister = ({ fullName, email, username, password, confirmPassword }) => {
  const errors = {};
  if (!fullName?.trim()) errors.fullName = 'Full name is required';
  if (!email?.trim()) errors.email = 'Email is required';
  else if (!isEmailValid(email)) errors.email = 'Enter a valid email';
  if (!username?.trim()) errors.username = 'Username is required';
  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  if (!confirmPassword) errors.confirmPassword = 'Confirm your password';
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};
