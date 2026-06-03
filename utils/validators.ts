// Validation error messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  NAME_TOO_SHORT: 'Name must be at least 2 characters',
  NAME_TOO_LONG: 'Name must not exceed 50 characters',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  AMOUNT_REQUIRED: 'Amount is required',
  AMOUNT_POSITIVE: 'Amount must be greater than 0',
  INVALID_DATE: 'Please select a valid date',
  FUTURE_DATE: 'Event date must be in the future',
  INVALID_TIME: 'Please enter a valid time',
};

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (supports E.164 format and various patterns)
export const isValidPhone = (phone: string): boolean => {
  // Remove spaces, dashes, and parentheses
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  // Validate E.164 format or standard formats
  return /^(\+?1)?[2-9]\d{1,14}$/.test(cleanPhone) || /^254\d{9}$/.test(cleanPhone);
};

// Member name validation
export const isValidName = (name: string): { valid: boolean; error?: string } => {
  const trimmed = name.trim();
  if (!trimmed) return { valid: false, error: VALIDATION_MESSAGES.REQUIRED };
  if (trimmed.length < 2) return { valid: false, error: VALIDATION_MESSAGES.NAME_TOO_SHORT };
  if (trimmed.length > 50) return { valid: false, error: VALIDATION_MESSAGES.NAME_TOO_LONG };
  return { valid: true };
};

// Amount validation
export const isValidAmount = (amount: string | number): { valid: boolean; error?: string } => {
  if (amount === '' || amount === null || amount === undefined) {
    return { valid: false, error: VALIDATION_MESSAGES.AMOUNT_REQUIRED };
  }
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(numAmount) || numAmount <= 0) {
    return { valid: false, error: VALIDATION_MESSAGES.AMOUNT_POSITIVE };
  }
  return { valid: true };
};

// Date validation
export const isValidDate = (dateString: string): { valid: boolean; error?: string } => {
  if (!dateString) return { valid: false, error: VALIDATION_MESSAGES.INVALID_DATE };
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return { valid: false, error: VALIDATION_MESSAGES.INVALID_DATE };
  }
  return { valid: true };
};

// Future date validation
export const isValidFutureDate = (dateString: string): { valid: boolean; error?: string } => {
  const dateValidation = isValidDate(dateString);
  if (!dateValidation.valid) return dateValidation;
  
  const date = new Date(dateString);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  
  if (date < now) {
    return { valid: false, error: VALIDATION_MESSAGES.FUTURE_DATE };
  }
  return { valid: true };
};

// Member form validation
export const validateMember = (
  member: any
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // First name
  const firstNameVal = isValidName(member.firstName || '');
  if (!firstNameVal.valid) errors.firstName = firstNameVal.error || VALIDATION_MESSAGES.REQUIRED;

  // Last name
  const lastNameVal = isValidName(member.lastName || '');
  if (!lastNameVal.valid) errors.lastName = lastNameVal.error || VALIDATION_MESSAGES.REQUIRED;

  // Phone
  if (member.phone && !isValidPhone(member.phone)) {
    errors.phone = VALIDATION_MESSAGES.INVALID_PHONE;
  }

  // Email (optional if provided, must be valid)
  if (member.email && !isValidEmail(member.email)) {
    errors.email = VALIDATION_MESSAGES.INVALID_EMAIL;
  }

  // Location
  const locationVal = isValidName(member.location || '');
  if (!locationVal.valid) errors.location = VALIDATION_MESSAGES.REQUIRED;

  return { valid: Object.keys(errors).length === 0, errors };
};

// Transaction form validation
export const validateTransaction = (
  transaction: any
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // Amount
  const amountVal = isValidAmount(transaction.amount);
  if (!amountVal.valid) errors.amount = amountVal.error || VALIDATION_MESSAGES.AMOUNT_REQUIRED;

  // Member name
  const memberNameVal = isValidName(transaction.memberName || '');
  if (!memberNameVal.valid) errors.memberName = VALIDATION_MESSAGES.REQUIRED;

  // Date
  const dateVal = isValidDate(transaction.date || '');
  if (!dateVal.valid) errors.date = dateVal.error || VALIDATION_MESSAGES.INVALID_DATE;

  return { valid: Object.keys(errors).length === 0, errors };
};

// Event form validation
export const validateEvent = (
  event: any
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  // Title
  const titleVal = isValidName(event.title || '');
  if (!titleVal.valid) errors.title = titleVal.error || VALIDATION_MESSAGES.REQUIRED;

  // Date
  const dateVal = isValidFutureDate(event.date || '');
  if (!dateVal.valid) errors.date = dateVal.error || VALIDATION_MESSAGES.FUTURE_DATE;

  // Location
  const locationVal = isValidName(event.location || '');
  if (!locationVal.valid) errors.location = VALIDATION_MESSAGES.REQUIRED;

  return { valid: Object.keys(errors).length === 0, errors };
};
