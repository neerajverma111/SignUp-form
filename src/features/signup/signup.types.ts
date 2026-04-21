import type { FormikErrors, FormikTouched } from 'formik'
import type {
  ChangeEventHandler,
  FocusEventHandler,
  FormEventHandler,
} from 'react'

export interface SignupFormValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  phone: string
  company: string
  jobTitle: string
}

/** Props for the presentational signup form (explicit prop drilling, no Formik in UI) */
export interface SignupFormProps {
  values: SignupFormValues
  errors: FormikErrors<SignupFormValues>
  touched: FormikTouched<SignupFormValues>
  isSubmitting: boolean
  submitSucceeded: boolean
  onChange: ChangeEventHandler<HTMLInputElement>
  onBlur: FocusEventHandler<HTMLInputElement>
  onSubmit: FormEventHandler<HTMLFormElement>
}
