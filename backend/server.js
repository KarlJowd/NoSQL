require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const authRoutes = require('./routes/user')
const memberRoutes = require('./routes/workouts')
const organizationRoutes = require('./routes/organizations')

// express app
const app = express()

// middleware
app.use(express.json())

app.use((req, res, next) => {
  console.log(req.path, req.method)
  next()
})

// CORS middleware (for development)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

// routes
app.use('/api/auth', authRoutes)
app.use('/api/members', memberRoutes)
app.use('/api/orgs', organizationRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({error: 'Route not found'})
})

// connect to db
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    // listen for requests
    app.listen(process.env.PORT, () => {
      console.log('===================================')
      console.log('One MSU - Student Portal Backend')
      console.log('===================================')
      console.log('✓ Connected to MongoDB')
      console.log(`✓ Server listening on port ${process.env.PORT}`)
      console.log('===================================')
    })
  })
  .catch((error) => {
    console.log('MongoDB connection error:', error)
  })
