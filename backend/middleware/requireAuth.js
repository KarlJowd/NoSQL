const jwt = require('jsonwebtoken')
const MemberAccount = require('../models/userModel')
const OrganizationAccount = require('../models/workoutModel')

const requireAuth = async (req, res, next) => {
  // Verify user is authenticated
  const { authorization } = req.headers

  if (!authorization) {
    return res.status(401).json({error: 'Authorization token required'})
  }

  const token = authorization.split(' ')[1]

  try {
    const { _id, role } = jwt.verify(token, process.env.SECRET)

    // Find user based on role
    if (role === 'MEMBER') {
      req.user = await MemberAccount.findOne({ _id }).select('_id role')
    } else if (role === 'ORG_ADMIN') {
      req.user = await OrganizationAccount.findOne({ _id }).select('_id role')
    } else {
      return res.status(401).json({error: 'Invalid role in token'})
    }

    if (!req.user) {
      return res.status(401).json({error: 'User not found'})
    }

    next()

  } catch (error) {
    console.log(error)
    res.status(401).json({error: 'Request is not authorized'})
  }
}

// Middleware to check if user is a member
const requireMember = (req, res, next) => {
  if (req.user.role !== 'MEMBER') {
    return res.status(403).json({error: 'Access denied. Members only.'})
  }
  next()
}

// Middleware to check if user is an org admin
const requireOrgAdmin = (req, res, next) => {
  if (req.user.role !== 'ORG_ADMIN') {
    return res.status(403).json({error: 'Access denied. Organization administrators only.'})
  }
  next()
}

module.exports = { requireAuth, requireMember, requireOrgAdmin }
