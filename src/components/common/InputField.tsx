import { ErrorText } from './ErrorText'
import styles from './InputField.module.scss'

export interface InputFieldProps {
  id: string
  name: string
  label: string
  type?: React.HTMLInputTypeAttribute
  autoComplete?: string
  placeholder?: string
  value: string
  error?: string
  touched?: boolean
  onChange: React.ChangeEventHandler<HTMLInputElement>
  onBlur: React.FocusEventHandler<HTMLInputElement>
  required?: boolean
}

export function InputField({
  id,
  name,
  label,
  type = 'text',
  autoComplete,
  placeholder,
  value,
  error,
  touched,
  onChange,
  onBlur,
  required = true,
}: InputFieldProps) {
  const showError = Boolean(touched && error)
  const errorId = `${id}-error`

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required ? <span className={styles.required}> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={styles.input}
        aria-invalid={showError}
        aria-describedby={showError ? errorId : undefined}
        aria-required={required}
      />
      <ErrorText id={errorId} message={showError ? error : undefined} />
    </div>
  )
}
