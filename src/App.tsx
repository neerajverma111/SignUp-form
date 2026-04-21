import { SignupForm } from './features/signup/SignupForm'
import { useSignupForm } from './features/signup/signup.logic'

/**
 * Composition root: wires container logic (`useSignupForm`) to the presentational `SignupForm`.
 */
function App() {
  const { signupFormProps } = useSignupForm()
  return <SignupForm {...signupFormProps} />
}

export default App
