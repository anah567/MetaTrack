import { useState } from 'react'
import { Login } from './components/auth/Login'
import { SignUp } from './components/auth/SignUp'

type Screen = 'login' | 'signup'

export default function App() {
  const [screen, setScreen] = useState<Screen>('login')

  if (screen === 'signup') {
    return <SignUp onGoToLogin={() => setScreen('login')} />
  }

  return (
    <Login
      onLoginSuccess={() => alert('Registro exitoso')}
      onGoToSignUp={() => setScreen('signup')}
    />
  )
}
