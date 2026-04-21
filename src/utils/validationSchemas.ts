import * as Yup from 'yup'

/** Shared Yup pieces for reuse across forms */
export const emailField = Yup.string()
  .trim()
  .required('Email is required')
  .email('Enter a valid email address')

export const passwordField = Yup.string()
  .required('Password is required')
  .min(8, 'Password must be at least 8 characters')
  .matches(/[a-z]/, 'Include at least one lowercase letter')
  .matches(/[A-Z]/, 'Include at least one uppercase letter')
  .matches(/[0-9]/, 'Include at least one number')

export const phoneField = Yup.string()
  .trim()
  .required('Phone number is required')
  .matches(
    /^[\d\s+().-]{10,}$/,
    'Use at least 10 digits; spaces and +()- are allowed',
  )

export const signupValidationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .required('Full name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: emailField,
  password: passwordField,
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
  phone: phoneField,
  company: Yup.string()
    .trim()
    .required('Company is required')
    .min(2, 'Company name is too short'),
  jobTitle: Yup.string()
    .trim()
    .required('Job title is required')
    .min(2, 'Job title is too short'),
})
