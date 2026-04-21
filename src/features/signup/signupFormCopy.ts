/** Static copy for the signup shell — keeps `SignupForm` declarative and DRY. */
export const SIGNUP_FORM_COPY = {
  title: 'Create your account',
  subtitle:
    'Join in a few steps. Your details are validated before sign-up completes.',
  successMessage:
    'Account details saved locally.',
  footer: {
    lead: 'Already have an account? ',
    linkLabel: 'Sign in',
    linkHref: '#sign-in',
  },
  submitButtonLabel: 'Create account',
} as const
