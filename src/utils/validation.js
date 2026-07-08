export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Invalid email format';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Minimum 8 characters required';
  if (!/[A-Z]/.test(password)) return 'At least one uppercase letter required';
  if (!/[a-z]/.test(password)) return 'At least one lowercase letter required';
  if (!/[0-9]/.test(password)) return 'At least one number required';
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'At least one special character required';
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords must match';
  return '';
};

export const validateName = (name) => {
  if (!name || name.trim().length === 0) return 'Full Name is required';
  return '';
};
