// मोबाइल नंबर चेक (सिर्फ 10 अंक और 6-9 से शुरू होना चाहिए - Indian standard)
export const validatePhone = (phone) => {
  if (!phone || phone.trim() === '') return 'empty';
  const regex = /^[6-9]\d{9}$/;
  if (!regex.test(phone)) return 'invalid';
  return 'valid';
};

// नाम चेक (कम से कम 3 अक्षर)
export const validateName = (name) => {
  if (!name || name.trim().length < 3) return 'invalid';
  return 'valid';
};

// ईमेल चेक
export const validateEmail = (email) => {
  if (!email || email.trim() === '') return 'empty';
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return 'invalid';
  return 'valid';
};
