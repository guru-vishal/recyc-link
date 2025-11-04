const SensorDisplay = ({ data, isConnected }) => {
  const { temperature, humidity, gasLevel } = data

  const sensors = [
    {
      id: 'temperature',
      label: 'Temperature',
      value: isConnected ? (temperature?.toFixed(1) || '0.0') : '---',
      unit: isConnected ? '°C' : '',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
      textColor: 'text-orange-400',
      status: isConnected ? (temperature > 35 ? 'warning' : 'normal') : 'disconnected',
    },
    {
      id: 'humidity',
      label: 'Humidity',
      value: isConnected ? (humidity?.toFixed(1) || '0.0') : '---',
      unit: isConnected ? '%' : '',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400',
      status: isConnected ? (humidity > 80 ? 'warning' : 'normal') : 'disconnected',
    },
    {
      id: 'gasLevel',
      label: 'Air Quality',
      value: isConnected ? (gasLevel?.toFixed(0) || '0') : '---',
      unit: isConnected ? 'ppm' : '',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      textColor: 'text-purple-400',
      status: isConnected ? (gasLevel > 500 ? 'warning' : 'normal') : 'disconnected',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {sensors.map((sensor, index) => (
        <div
          key={sensor.id}
          className={`sensor-card ${sensor.bgColor} border ${sensor.borderColor}`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Icon */}
          <div className={`p-4 rounded-full bg-gradient-to-br ${sensor.color} shadow-lg ${isConnected ? 'animate-pulse-slow' : 'opacity-50'}`}>
            <div className={`${sensor.textColor} ${
              sensor.id === 'temperature' ? 'light-theme:text-orange-700' :
              sensor.id === 'humidity' ? 'light-theme:text-blue-700' :
              'light-theme:text-purple-700'
            }`}>
              {sensor.icon}
            </div>
          </div>

          {/* Label */}
          <div>
                      {/* Sensor Label */}
          <p className="text-slate-400 light-theme:text-slate-700 text-sm font-medium">
            {sensor.label}
          </p>
            <div className="flex items-baseline justify-center mt-1">
              <span className={`text-4xl font-bold ${isConnected ? sensor.textColor : 'text-slate-500 light-theme:text-slate-600'}`}>
                {sensor.value}
              </span>
              <span className="text-lg text-slate-400 light-theme:text-slate-700 ml-1 font-medium">{sensor.unit}</span>
            </div>
          </div>

          {/* Status Indicator */}
          {sensor.status === 'disconnected' && (
            <div className="badge bg-slate-700/50 light-theme:bg-slate-300 text-slate-400 light-theme:text-slate-700 border-slate-600 light-theme:border-slate-400">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
              </svg>
              No Data
            </div>
          )}
          {sensor.status === 'warning' && (
            <div className="badge badge-warning animate-pulse">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              High Level
            </div>
          )}
          {sensor.status === 'normal' && (
            <div className="badge badge-success">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Normal
            </div>
          )}

          {/* Animated Progress Bar */}
          <div className="w-full bg-slate-700/30 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${sensor.color} rounded-full transition-all duration-1000 ease-out`}
              style={{
                width: !isConnected ? '0%' :
                  sensor.id === 'temperature' 
                  ? `${Math.min((temperature / 50) * 100, 100)}%`
                  : sensor.id === 'humidity'
                  ? `${Math.min((humidity / 100) * 100, 100)}%`
                  : `${Math.min((gasLevel / 1000) * 100, 100)}%`
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SensorDisplay