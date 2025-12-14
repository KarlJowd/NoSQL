const express = require('express')

// controller functions
const { 
  loginMember, 
  signupMember, 
  loginOrganization, 
  signupOrganization 
} = require('../controllers/userController')

const router = express.Router()

// Member auth routes
router.post('/member/login', loginMember)
router.post('/member/signup', signupMember)

// Organization auth routes
router.post('/org/login', loginOrganization)
router.post('/org/signup', signupOrganization)

module.exports = router