import { useState } from 'react'

const CompartmentControl = ({ binStatus, onControl, disabled, isConnected }) => {
  const [loading, setLoading] = useState({ recyclable: false, nonRecyclable: false })

  const handleControl = async (compartment, action) => {
    setLoading({ ...loading, [compartment]: true })
    await onControl(compartment, action)
    setTimeout(() => {
      setLoading({ ...loading, [compartment]: false })
    }, 1000)
  }

  const compartments = [
    {
      id: 'recyclable',
      name: 'Recyclable',
      description: 'Paper, Plastic, Glass, Metal',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
      hoverColor: 'hover:border-green-500',
      status: binStatus.recyclableLid,
    },
    {
      id: 'nonRecyclable',
      name: 'Non-Recyclable',
      description: 'General Waste',
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      hoverColor: 'hover:border-red-500',
      status: binStatus.nonRecyclableLid,
    },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {compartments.map((compartment, index) => (
        <div
          key={compartment.id}
          className={`compartment-btn ${compartment.bgColor} border-2 ${compartment.borderColor} ${
            !disabled ? compartment.hoverColor : 'opacity-50 cursor-not-allowed'
          } space-y-4`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Icon with Status Indicator */}
          <div className="relative">
            <div className={`p-6 rounded-full bg-gradient-to-br ${compartment.color} shadow-2xl ${
              isConnected && compartment.status === 'open' ? 'animate-pulse' : ''
            }`}>
              <div className="text-white">
                {compartment.icon}
              </div>
            </div>
            {/* Status Badge - Only show when connected */}
            {isConnected && (
              <div className={`absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs font-bold ${
                compartment.status === 'open' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-slate-600 text-slate-300'
              }`}>
                {compartment.status === 'open' ? 'OPEN' : 'CLOSED'}
              </div>
            )}
          </div>

          {/* Compartment Info */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2 text-white light-theme:text-slate-900 light-theme:drop-shadow-sm">{compartment.name}</h3>
            <p className="text-slate-400 light-theme:text-slate-700 text-sm font-medium">{compartment.description}</p>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-3 w-full">
            <button
              onClick={() => handleControl(compartment.id, 'open')}
              disabled={disabled || loading[compartment.id] || compartment.status === 'open'}
              className={`flex-1 ${
                compartment.status === 'open' || disabled || loading[compartment.id]
                  ? 'btn-disabled'
                  : 'btn-success'
              }`}
            >
              {loading[compartment.id] ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Opening...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                  Open
                </span>
              )}
            </button>

            <button
              onClick={() => handleControl(compartment.id, 'close')}
              disabled={disabled || loading[compartment.id] || compartment.status === 'closed'}
              className={`flex-1 ${
                compartment.status === 'closed' || disabled || loading[compartment.id]
                  ? 'btn-disabled'
                  : 'btn-danger'
              }`}
            >
              {loading[compartment.id] ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Closing...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  Close
                </span>
              )}
            </button>
          </div>

          {/* Disabled/Disconnected Message */}
          {!isConnected ? (
            <div className="w-full bg-orange-500/10 light-theme:bg-orange-600/15 border border-orange-500/30 light-theme:border-orange-600/40 rounded-lg p-3 text-center">
              <p className="text-orange-400 light-theme:text-orange-700 text-sm font-medium flex items-center justify-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414" />
                </svg>
                Not Connected
              </p>
            </div>
          ) : disabled ? (
            <div className="w-full bg-yellow-500/10 light-theme:bg-yellow-600/15 border border-yellow-500/30 light-theme:border-yellow-600/40 rounded-lg p-3 text-center">
              <p className="text-yellow-400 light-theme:text-yellow-700 text-sm font-medium flex items-center justify-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Locked - Another user is controlling
              </p>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default CompartmentControl