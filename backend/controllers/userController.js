const MemberAccount = require('../models/userModel')
const OrganizationAccount = require('../models/workoutModel')
const jwt = require('jsonwebtoken')

const createToken = (_id, role) => {
  return jwt.sign({_id, role}, process.env.SECRET, { expiresIn: '7d' })
}

// ============ MEMBER AUTH ============

// Login a member
const loginMember = async (req, res) => {
  const {email, password} = req.body

  try {
    const member = await MemberAccount.login(email, password)
    const token = createToken(member._id, member.role)
    
    res.status(200).json({
      _id: member._id,
      email: member.email,
      role: member.role,
      firstName: member.firstName,
      lastName: member.lastName,
      token
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Signup a member
const signupMember = async (req, res) => {
  const { email, password, studentId, firstName, lastName, course, yearLevel } = req.body

  try {
    const member = await MemberAccount.signup({
      email,
      password,
      studentId,
      firstName,
      lastName,
      course,
      yearLevel
    })
    
    const token = createToken(member._id, member.role)
    
    res.status(201).json({
      _id: member._id,
      email: member.email,
      role: member.role,
      firstName: member.firstName,
      lastName: member.lastName,
      token
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// ============ ORGANIZATION AUTH ============

// Login an organization
const loginOrganization = async (req, res) => {
  const {email, password} = req.body

  try {
    const org = await OrganizationAccount.login(email, password)
    const token = createToken(org._id, org.role)
    
    res.status(200).json({
      _id: org._id,
      email: org.email,
      role: org.role,
      organizationName: org.organizationName,
      token
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Signup an organization
const signupOrganization = async (req, res) => {
  const { email, password, organizationName, organizationCode, category } = req.body

  try {
    const org = await OrganizationAccount.signup({
      email,
      password,
      organizationName,
      organizationCode,
      category
    })
    
    const token = createToken(org._id, org.role)
    
    res.status(201).json({
      _id: org._id,
      email: org.email,
      role: org.role,
      organizationName: org.organizationName,
      token
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

module.exports = { 
  loginMember, 
  signupMember, 
  loginOrganization, 
  signupOrganization 
}
