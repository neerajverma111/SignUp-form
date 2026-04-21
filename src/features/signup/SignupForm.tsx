import { Button } from '../../components/common/Button'
import { FormWrapper } from '../../components/common/FormWrapper'
import { InputField } from '../../components/common/InputField'
import { SIGNUP_FORM_COPY } from './signupFormCopy'
import { SIGNUP_INPUT_FIELDS } from './signupFieldConfig'
import type { SignupFormProps } from './signup.types'
import styles from './signup.module.scss'

/**
 * Presentational signup form: receives all state and handlers via props (container uses `useSignupForm`).
 */
export function SignupForm({
  values,
  errors,
  touched,
  isSubmitting,
  submitSucceeded,
  onChange,
  onBlur,
  onSubmit,
}: SignupFormProps) {
  const { title, subtitle, successMessage, footer, submitButtonLabel } =
    SIGNUP_FORM_COPY

  return (
    <FormWrapper
      title={title}
      subtitle={subtitle}
      footer={
        <span>
          {footer.lead}
          <a href={footer.linkHref}>{footer.linkLabel}</a>
        </span>
      }
    >
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        {submitSucceeded ? (
          <div className={styles.success} role="status">
            {successMessage}
          </div>
        ) : null}

        <div className={styles.grid}>
          {SIGNUP_INPUT_FIELDS.map((field) => (
            <InputField
              key={field.name}
              id={field.id}
              name={field.name}
              type={field.type}
              label={field.label}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              value={values[field.name]}
              error={errors[field.name]}
              touched={touched[field.name]}
              onChange={onChange}
              onBlur={onBlur}
            />
          ))}
        </div>

        <div className={styles.actions}>
          <Button type="submit" variant="primary" fullWidth loading={isSubmitting}>
            {submitButtonLabel}
          </Button>
        </div>
      </form>
    </FormWrapper>
  )
}
