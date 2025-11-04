import { useState, useEffect } from 'react'
import LoginForm from './components/LoginForm'
import SignupForm from './components/SignupForm'
import Dashboard from './components/Dashboard'
import Toast from './components/Toast'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [showSignup, setShowSignup] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  // Load user session from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('recyclink_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsLoggedIn(true)
      } catch (error) {
        console.error('Error loading user session:', error)
        localStorage.removeItem('recyclink_user')
      }
    }
  }, [])

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type })
  }

  const hideToast = () => {
    setToast({ ...toast, show: false })
  }

  const handleLogin = (userData) => {
    setIsLoggedIn(true)
    setUser(userData)
    // Save user session to localStorage
    localStorage.setItem('recyclink_user', JSON.stringify(userData))
    showToast(`Welcome back, ${userData.username}! 🎉`, 'success')
  }

  const handleSignup = (userData) => {
    // After successful signup, automatically log them in
    setIsLoggedIn(true)
    setUser(userData)
    // Save user session to localStorage
    localStorage.setItem('recyclink_user', JSON.stringify(userData))
    showToast(`Account created successfully! Welcome, ${userData.username}! 🎉`, 'success')
  }

  const handleLogout = () => {
    const username = user?.username
    setIsLoggedIn(false)
    setUser(null)
    setShowSignup(false)
    // Clear user session from localStorage
    localStorage.removeItem('recyclink_user')
    showToast(`Goodbye, ${username}! See you soon! 👋`, 'info')
  }

  const switchToSignup = () => {
    setShowSignup(true)
  }

  const switchToLogin = () => {
    setShowSignup(false)
  }

  return (
    <div className="App">
      {!isLoggedIn ? (
        showSignup ? (
          <SignupForm onSignup={handleSignup} onSwitchToLogin={switchToLogin} />
        ) : (
          <LoginForm onLogin={handleLogin} onSwitchToSignup={switchToSignup} />
        )
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
      
      {/* Global Toast Notification */}
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </div>
  )
}

export default App
