import axios from 'axios'

// Get API configuration from environment variables
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api'

// Storage key for NodeMCU URL
const NODEMCU_URL_KEY = 'recyclink_nodemcu_url'

// Get NodeMCU URL from localStorage only (no default)
const getStoredNodeMCUUrl = () => {
  return localStorage.getItem(NODEMCU_URL_KEY) || null
}

// Create axios instance for backend (authentication)
const backendApi = axios.create({
  baseURL: BACKEND_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Create axios instance for NodeMCU (sensors/control)
// This will be dynamically updated when user changes IP
let nodeMCUApi = null

// Initialize NodeMCU API if URL is configured
const storedUrl = getStoredNodeMCUUrl()
if (storedUrl) {
  nodeMCUApi = axios.create({
    baseURL: storedUrl,
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

// Function to update NodeMCU URL
export const updateNodeMCUUrl = (newUrl) => {
  localStorage.setItem(NODEMCU_URL_KEY, newUrl)
  // Recreate axios instance with new URL
  nodeMCUApi = axios.create({
    baseURL: newUrl,
    timeout: 5000,
    headers: {
      'Content-Type': 'application/json',
    },
  })
}

// Function to get current NodeMCU URL
export const getNodeMCUUrl = () => {
  return getStoredNodeMCUUrl()
}

// ========================================
// AUTHENTICATION APIs (Backend Server)
// ========================================

// Login API - Connects to backend server
export const login = async (username, password) => {
  try {
    const response = await backendApi.post('/auth/login', { username, password })
    return response.data
  } catch (error) {
    console.error('Login error:', error)
    throw error.response?.data || { success: false, message: 'Unable to connect to server' }
  }
}

// Signup API - Connects to backend server
export const signup = async (username, email, password) => {
  try {
    const response = await backendApi.post('/auth/signup', { username, email, password })
    return response.data
  } catch (error) {
    console.error('Signup error:', error)
    throw error.response?.data || { success: false, message: 'Unable to connect to server' }
  }
}

// ========================================
// SENSOR & CONTROL APIs (NodeMCU)
// ========================================

// ========================================
// SENSOR & CONTROL APIs (NodeMCU)
// ========================================

// Get sensor data - Connects to NodeMCU
export const getSensorData = async () => {
  if (!nodeMCUApi) {
    throw new Error('NodeMCU URL not configured. Please set it in Settings.')
  }
  try {
    const response = await nodeMCUApi.get('/sensors')
    return response.data
  } catch (error) {
    console.error('Sensor data error:', error)
    throw error
  }
}

// Get bin status - Connects to NodeMCU
export const getBinStatus = async () => {
  if (!nodeMCUApi) {
    throw new Error('NodeMCU URL not configured. Please set it in Settings.')
  }
  try {
    const response = await nodeMCUApi.get('/status')
    return response.data
  } catch (error) {
    console.error('Bin status error:', error)
    throw error
  }
}

// Control compartment - Connects to NodeMCU
export const controlCompartment = async (compartment, action) => {
  if (!nodeMCUApi) {
    throw new Error('NodeMCU URL not configured. Please set it in Settings.')
  }
  try {
    const response = await nodeMCUApi.post('/control', { compartment, action })
    return response.data
  } catch (error) {
    console.error('Control error:', error)
    throw error
  }
}

export default { backendApi, nodeMCUApi }