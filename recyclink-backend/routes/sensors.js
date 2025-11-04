import express from 'express'

const router = express.Router()

// GET /api/sensors - Get sensor data
router.get('/sensors', (req, res) => {
  res.status(503).json({
    success: false,
    message: 'Sensor endpoint not implemented. Connect to NodeMCU for real sensor data.'
  })
})

// GET /api/status - Get bin status
router.get('/status', (req, res) => {
  res.status(503).json({
    success: false,
    message: 'Status endpoint not implemented. Connect to NodeMCU for real bin status.'
  })
})

// POST /api/control - Control compartment
router.post('/control', (req, res) => {
  res.status(503).json({
    success: false,
    message: 'Control endpoint not implemented. Connect to NodeMCU for compartment control.'
  })
})

export default router
