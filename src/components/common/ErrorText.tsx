import styles from './ErrorText.module.scss'

interface ErrorTextProps {
  id: string
  message?: string
}

export function ErrorText({ id, message }: ErrorTextProps) {
  if (!message) return null
  return (
    <p id={id} className={styles.errorText} role="alert">
      {message}
    </p>
  )
}
