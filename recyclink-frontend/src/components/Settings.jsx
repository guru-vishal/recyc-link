import { useState, useEffect } from 'react'
import { updateNodeMCUUrl, getNodeMCUUrl } from '../services/api'

const Settings = ({ onClose }) => {
  const [ipAddress, setIpAddress] = useState('')
  const [port, setPort] = useState('80')
  const [testStatus, setTestStatus] = useState(null)
  const [isTesting, setIsTesting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    // Load saved IP address
    const savedUrl = getNodeMCUUrl()
    if (savedUrl) {
      try {
        const url = new URL(savedUrl)
        setIpAddress(url.hostname)
        setPort(url.port || '80')
      } catch {
        // Invalid saved URL, leave fields empty
        setIpAddress('')
        setPort('80')
      }
    } else {
      // No saved URL, leave fields empty
      setIpAddress('')
      setPort('80')
    }
  }, [])

  const validateIP = (ip) => {
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/
    if (!ipRegex.test(ip)) return false
    
    const parts = ip.split('.')
    return parts.every(part => {
      const num = parseInt(part)
      return num >= 0 && num <= 255
    })
  }

  const testConnection = async () => {
    if (!validateIP(ipAddress)) {
      setTestStatus({ success: false, message: 'Invalid IP address format' })
      return
    }

    setIsTesting(true)
    setTestStatus(null)

    try {
      const testUrl = `http://${ipAddress}${port ? ':' + port : ''}`
      const response = await fetch(`${testUrl}/sensors`, {
        method: 'GET',
        mode: 'cors',
        signal: AbortSignal.timeout(5000)
      })

      if (response.ok) {
        setTestStatus({ success: true, message: 'Connection successful! ✓' })
      } else {
        setTestStatus({ success: false, message: `Server responded with status ${response.status}` })
      }
    } catch (error) {
      if (error.name === 'TimeoutError') {
        setTestStatus({ success: false, message: 'Connection timeout. Check if NodeMCU is powered on.' })
      } else {
        setTestStatus({ success: false, message: 'Cannot reach NodeMCU. Check IP address and network.' })
      }
    } finally {
      setIsTesting(false)
    }
  }

  const handleSave = () => {
    if (!validateIP(ipAddress)) {
      setTestStatus({ success: false, message: 'Invalid IP address format' })
      return
    }

    const newUrl = `http://${ipAddress}${port ? ':' + port : ''}`
    updateNodeMCUUrl(newUrl)
    
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      onClose()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-slate-800/95 light-theme:bg-white/95 backdrop-blur-lg border border-slate-700 light-theme:border-slate-300 rounded-2xl p-8 max-w-xl w-full mx-4 shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white light-theme:text-slate-900">NodeMCU Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700/50 light-theme:hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-slate-400 light-theme:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Description */}
        <p className="text-slate-400 light-theme:text-slate-700 mb-6">
          Configure the IP address of your NodeMCU smart bin controller. Make sure your device is connected to the same network.
        </p>

        {/* Form */}
        <div className="space-y-4">
          {/* IP Address Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 light-theme:text-slate-700 mb-2">
              IP Address
            </label>
            <input
              type="text"
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              placeholder="192.168.4.1"
              className="w-full px-4 py-3 bg-slate-700/50 light-theme:bg-slate-100 border border-slate-600 light-theme:border-slate-300 rounded-xl text-white light-theme:text-slate-900 placeholder-slate-500 light-theme:placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
            <p className="text-xs text-slate-500 light-theme:text-slate-600 mt-1">
              Example: 192.168.4.1 or 192.168.1.100
            </p>
          </div>

          {/* Port Input */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 light-theme:text-slate-700 mb-2">
              Port (optional)
            </label>
            <input
              type="text"
              value={port}
              onChange={(e) => setPort(e.target.value)}
              placeholder="80"
              className="w-full px-4 py-3 bg-slate-700/50 light-theme:bg-slate-100 border border-slate-600 light-theme:border-slate-300 rounded-xl text-white light-theme:text-slate-900 placeholder-slate-500 light-theme:placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
            <p className="text-xs text-slate-500 light-theme:text-slate-600 mt-1">
              Leave as 80 for default HTTP port
            </p>
          </div>

          {/* Test Connection Button */}
          <button
            onClick={testConnection}
            disabled={isTesting}
            className="w-full px-4 py-3 bg-slate-700 light-theme:bg-slate-200 hover:bg-slate-600 light-theme:hover:bg-slate-300 text-white light-theme:text-slate-900 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
          >
            {isTesting ? (
              <>
                <div className="spinner-small"></div>
                <span>Testing Connection...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
                <span>Test Connection</span>
              </>
            )}
          </button>

          {/* Test Status */}
          {testStatus && (
            <div className={`p-4 rounded-xl border ${
              testStatus.success 
                ? 'bg-green-500/10 border-green-500/30 text-green-400' 
                : 'bg-red-500/10 border-red-500/30 text-red-400'
            } animate-slide-down`}>
              <div className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {testStatus.success ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  )}
                </svg>
                <p className="text-sm">{testStatus.message}</p>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-slate-700 light-theme:bg-slate-200 hover:bg-slate-600 light-theme:hover:bg-slate-300 text-white light-theme:text-slate-900 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/25"
          >
            Save Settings
          </button>
        </div>

        {/* Success Animation */}
        {showSuccess && (
          <div className="absolute inset-0 bg-slate-800/95 light-theme:bg-white/95 backdrop-blur-lg rounded-2xl flex items-center justify-center animate-fade-in">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-slow">
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-xl font-bold text-white light-theme:text-slate-900">Settings Saved!</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .spinner-small {
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-left-color: white;
          border-radius: 50%;
          width: 16px;
          height: 16px;
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  )
}

export default Settings
