import type { HTMLInputTypeAttribute } from 'react'
import type { SignupFormValues } from './signup.types'

export interface SignupInputFieldConfig {
  id: string
  name: keyof SignupFormValues
  label: string
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  placeholder: string
}

/** Single source of truth for signup inputs — rendered via `.map()` in `SignupForm`. */
export const SIGNUP_INPUT_FIELDS: readonly SignupInputFieldConfig[] = [
  {
    id: 'signup-fullName',
    name: 'fullName',
    label: 'Full name',
    autoComplete: 'name',
    placeholder: 'Jane Doe',
  },
  {
    id: 'signup-email',
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'you@company.com',
  },
  {
    id: 'signup-phone',
    name: 'phone',
    label: 'Phone',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: '+1 (555) 000-0000',
  },
  {
    id: 'signup-company',
    name: 'company',
    label: 'Company',
    autoComplete: 'organization',
    placeholder: 'Acme Inc.',
  },
  {
    id: 'signup-jobTitle',
    name: 'jobTitle',
    label: 'Job title',
    autoComplete: 'organization-title',
    placeholder: 'Product Designer',
  },
  {
    id: 'signup-password',
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
    placeholder: '••••••••',
  },
  {
    id: 'signup-confirmPassword',
    name: 'confirmPassword',
    label: 'Confirm password',
    type: 'password',
    autoComplete: 'new-password',
    placeholder: 'Repeat password',
  },
]
