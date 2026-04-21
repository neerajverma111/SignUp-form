import { useFormik } from 'formik'
import { useMemo, useState } from 'react'
import { signupValidationSchema } from '../../utils/validationSchemas'
import type { SignupFormValues } from './signup.types'

const STORAGE_KEY = 'signup_form_snapshot'

const emptyValues: SignupFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  company: '',
  jobTitle: '',
}

function parseStoredSnapshot(): Partial<SignupFormValues> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const data = JSON.parse(raw) as Record<string, unknown>
    const pick = (key: keyof SignupFormValues): string => {
      const v = data[key]
      return typeof v === 'string' ? v : ''
    }
    return {
      fullName: pick('fullName'),
      email: pick('email'),
      phone: pick('phone'),
      company: pick('company'),
      jobTitle: pick('jobTitle'),
    }
  } catch {
    return {}
  }
}

function persistSnapshot(values: SignupFormValues) {
  const safe = {
    fullName: values.fullName,
    email: values.email,
    phone: values.phone,
    company: values.company,
    jobTitle: values.jobTitle,
    lastSubmittedAt: new Date().toISOString(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
}

export function useSignupForm() {
  const [submitSucceeded, setSubmitSucceeded] = useState(false)

  const initialValues = useMemo(
    () => ({ ...emptyValues, ...parseStoredSnapshot() }),
    [],
  )

  const formik = useFormik({
    initialValues,
    validationSchema: signupValidationSchema,
    validateOnBlur: true,
    validateOnChange: true,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitSucceeded(false)
      await new Promise((r) => setTimeout(r, 400))
      persistSnapshot(values)
      setSubmitSucceeded(true)
      setSubmitting(false)
    },
  })

  const signupFormProps = useMemo(
    () => ({
      values: formik.values,
      errors: formik.errors,
      touched: formik.touched,
      isSubmitting: formik.isSubmitting,
      submitSucceeded,
      onChange: formik.handleChange,
      onBlur: formik.handleBlur,
      onSubmit: formik.handleSubmit,
    }),
    [
      formik.values,
      formik.errors,
      formik.touched,
      formik.isSubmitting,
      formik.handleChange,
      formik.handleBlur,
      formik.handleSubmit,
      submitSucceeded,
    ],
  )

  return { signupFormProps }
}
