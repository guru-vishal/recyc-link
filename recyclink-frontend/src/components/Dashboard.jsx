/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import { getSensorData, getBinStatus, controlCompartment } from '../services/api'
import SensorDisplay from './SensorDisplay'
import CompartmentControl from './CompartmentControl'
import Toast from './Toast'
import Settings from './Settings'
import { useTheme } from '../contexts/ThemeContext'

const Dashboard = ({ user, onLogout }) => {
  const { theme, toggleTheme } = useTheme()
  const [sensorData, setSensorData] = useState({
    temperature: 0,
    humidity: 0,
    gasLevel: 0,
  })
  const [binStatus, setBinStatus] = useState({
    isOccupied: false,
    recyclableLid: 'closed',
    nonRecyclableLid: 'closed',
    activeUser: null,
  })
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [isConnected, setIsConnected] = useState(false)

  // Fetch data on mount and set interval
  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 3000) // Poll every 3 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [sensors, status] = await Promise.all([
        getSensorData(),
        getBinStatus()
      ])
      setSensorData(sensors)
      setBinStatus(status)
      setIsConnected(true)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      setIsConnected(false)
      setLoading(false)
    }
  }

  const handleCompartmentControl = async (compartment, action) => {
    try {
      const response = await controlCompartment(compartment, action)
      if (response.success) {
        showToast(`${compartment} compartment ${action}ed successfully`, 'success')
        fetchData() // Refresh data
      } else {
        showToast(response.message || 'Operation failed', 'error')
      }
    } catch (error) {
      showToast('Failed to control compartment', 'error')
    }
  }

  const showToast = (message, type) => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000)
  }

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true)
  }

  const confirmLogout = () => {
    setShowLogoutConfirm(false)
    onLogout()
  }

  const cancelLogout = () => {
    setShowLogoutConfirm(false)
  }

  const handleSettingsClose = () => {
    setShowSettings(false)
    // Refresh data after settings change
    fetchData()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="spinner mx-auto"></div>
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in">
      {/* Header */}
      <header className="mb-8 animate-slide-down">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent pb-1 leading-tight">
                RecycLink
              </h1>
              <p className="text-slate-400 light-theme:text-slate-600">Control Center</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="text-right hidden md:block">
              <p className="text-sm text-slate-400 dark:text-slate-400 light-theme:text-slate-600">Logged in as</p>
              <p className="font-semibold text-white dark:text-white light-theme:text-slate-900">{user.username}</p>
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-slate-700/50 dark:hover:bg-slate-700/50 light-theme:hover:bg-slate-200/50 rounded-lg transition-colors group"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <svg className="w-6 h-6 text-slate-400 group-hover:text-yellow-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-slate-600 group-hover:text-slate-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors group"
              title="Settings"
            >
              <svg className="w-6 h-6 text-slate-400 group-hover:text-white group-hover:rotate-90 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button
              onClick={handleLogoutClick}
              className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-semibold px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Bin Status Card */}
        <div className="card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white light-theme:text-slate-900">Bin Status</h2>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                !isConnected ? 'bg-gray-500' : binStatus.isOccupied ? 'bg-red-500 animate-pulse' : 'bg-green-500 animate-pulse'
              }`}></div>
              <span className={`font-semibold ${
                !isConnected ? 'text-gray-400' : binStatus.isOccupied ? 'text-red-400' : 'text-green-400'
              }`}>
                {!isConnected ? 'Disconnected' : binStatus.isOccupied ? 'In Use' : 'Available'}
              </span>
            </div>
          </div>

          {!isConnected && (
            <div className="bg-orange-500/10 light-theme:bg-orange-600/15 border border-orange-500/30 light-theme:border-orange-600/40 rounded-lg p-4 mb-4">
              <div className="flex items-start space-x-3">
                <svg className="w-6 h-6 text-orange-400 light-theme:text-orange-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-orange-400 light-theme:text-orange-700 font-semibold mb-1">NodeMCU Not Connected</p>
                  <p className="text-orange-300/80 light-theme:text-orange-600/90 text-sm">
                    Unable to connect to the smart bin. Please check if the NodeMCU is powered on and the IP address is correct.
                  </p>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="mt-3 text-sm text-orange-400 light-theme:text-orange-700 hover:text-orange-300 light-theme:hover:text-orange-800 underline"
                  >
                    Configure NodeMCU Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {binStatus.activeUser && binStatus.activeUser !== user.username && isConnected && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-4">
              <p className="text-yellow-400">
                <span className="font-semibold">{binStatus.activeUser}</span> is currently using the bin
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-slate-700/30 light-theme:bg-slate-200/50 rounded-xl">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isConnected && binStatus.recyclableLid === 'open' ? 'bg-green-500/20' : 'bg-slate-600/20 light-theme:bg-slate-400/30'
              }`}>
                <svg className={`w-6 h-6 ${
                  isConnected && binStatus.recyclableLid === 'open' ? 'text-green-400' : 'text-slate-400 light-theme:text-slate-600'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-slate-400 light-theme:text-slate-700 font-medium">Recyclable Lid</p>
                <p className={`font-semibold ${
                  !isConnected ? 'text-slate-500 light-theme:text-slate-500' : binStatus.recyclableLid === 'open' ? 'text-green-400' : 'text-slate-300 light-theme:text-slate-800'
                }`}>
                  {!isConnected ? '---' : binStatus.recyclableLid === 'open' ? 'Open' : 'Closed'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-slate-700/30 light-theme:bg-slate-200/50 rounded-xl">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isConnected && binStatus.nonRecyclableLid === 'open' ? 'bg-red-500/20' : 'bg-slate-600/20 light-theme:bg-slate-400/30'
              }`}>
                <svg className={`w-6 h-6 ${
                  isConnected && binStatus.nonRecyclableLid === 'open' ? 'text-red-400' : 'text-slate-400 light-theme:text-slate-600'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-slate-400 light-theme:text-slate-700 font-medium">Non-Recyclable Lid</p>
                <p className={`font-semibold ${
                  !isConnected ? 'text-slate-500 light-theme:text-slate-500' : binStatus.nonRecyclableLid === 'open' ? 'text-red-400' : 'text-slate-300 light-theme:text-slate-800'
                }`}>
                  {!isConnected ? '---' : binStatus.nonRecyclableLid === 'open' ? 'Open' : 'Closed'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sensor Data */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold mb-4 text-white light-theme:text-slate-900 light-theme:drop-shadow-sm">Environmental Sensors</h2>
          <SensorDisplay data={sensorData} isConnected={isConnected} />
        </div>

        {/* Compartment Controls */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-4 text-white light-theme:text-slate-900 light-theme:drop-shadow-sm">Compartment Controls</h2>
          <CompartmentControl
            binStatus={binStatus}
            onControl={handleCompartmentControl}
            disabled={!isConnected || (binStatus.activeUser && binStatus.activeUser !== user.username)}
            isConnected={isConnected}
          />
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, show: false })} />
      )}

      {/* Settings Modal */}
      {showSettings && (
        <Settings onClose={handleSettingsClose} />
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-slate-800/90 light-theme:bg-white/95 backdrop-blur-lg border border-slate-700 light-theme:border-slate-300 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl animate-slide-up">
            <div className="text-center">
              {/* Icon */}
              <div className="mx-auto w-16 h-16 bg-yellow-500/10 light-theme:bg-yellow-500/20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white light-theme:text-slate-900 mb-2">
                Confirm Logout
              </h3>

              {/* Message */}
              <p className="text-slate-400 light-theme:text-slate-700 mb-8">
                Are you sure you want to logout? You'll need to login again to access the dashboard.
              </p>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={cancelLogout}
                  className="flex-1 px-6 py-3 bg-slate-700 light-theme:bg-slate-200 hover:bg-slate-600 light-theme:hover:bg-slate-300 text-white light-theme:text-slate-900 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-red-500/25"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 pb-8">
        <div className="card text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Branding */}
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-white light-theme:text-slate-900">RecycLink</h3>
                <p className="text-xs text-slate-400 light-theme:text-slate-600">Smart Waste Management</p>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-sm text-slate-400 light-theme:text-slate-600">
              © {new Date().getFullYear()} RecycLink. All rights reserved.
            </div>

            {/* Links */}
            <div className="flex items-center space-x-4 text-sm">
              <a href="#" className="text-slate-400 light-theme:text-slate-600 hover:text-primary-400 light-theme:hover:text-primary-600 transition-colors">
                About
              </a>
              <span className="text-slate-600 light-theme:text-slate-400">•</span>
              <a href="#" className="text-slate-400 light-theme:text-slate-600 hover:text-primary-400 light-theme:hover:text-primary-600 transition-colors">
                Help
              </a>
              <span className="text-slate-600 light-theme:text-slate-400">•</span>
              <a href="#" className="text-slate-400 light-theme:text-slate-600 hover:text-primary-400 light-theme:hover:text-primary-600 transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Dashboard