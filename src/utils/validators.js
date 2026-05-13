// Tiny form validators. The backend is the source of truth - these only
// catch obvious mistakes early so the user doesn't have to wait for a
// round trip to learn their email is missing an @.

export const isEmail = (value) =>
  typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isStrongPassword = (value) =>
  typeof value === 'string' && value.length >= 6;

export const isRequired = (value) =>
  value !== null && value !== undefined && String(value).trim().length > 0;

export const validateRegister = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!isRequired(name)) errors.name = 'Name is required';
  if (!isEmail(email)) errors.email = 'Enter a valid email address';
  if (!isStrongPassword(password)) errors.password = 'Password must be at least 6 characters';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!isEmail(email)) errors.email = 'Enter a valid email address';
  if (!isRequired(password)) errors.password = 'Password is required';
  return errors;
};

export const validateForgot = ({ email }) => {
  const errors = {};
  if (!isEmail(email)) errors.email = 'Enter a valid email address';
  return errors;
};

export const validateReset = ({ password, confirmPassword }) => {
  const errors = {};
  if (!isStrongPassword(password)) errors.password = 'Password must be at least 6 characters';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
};

export const extractServerMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
};
