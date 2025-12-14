const MemberAccount = require('../models/userModel')
const OrganizationMembership = require('../models/organizationMembershipModel')
const OrganizationAccount = require('../models/workoutModel')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

// ============ MEMBER PROFILE OPERATIONS ============

// Get current member's profile
const getMyProfile = async (req, res) => {
  try {
    const member = await MemberAccount.findById(req.user._id).select('-password')
    
    if (!member) {
      return res.status(404).json({error: 'Member not found'})
    }
    
    res.status(200).json(member)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Update current member's profile
const updateMyProfile = async (req, res) => {
  try {
    const { firstName, lastName, course, yearLevel, phoneNumber, bio } = req.body
    
    // Fields that cannot be updated
    const protectedFields = ['email', 'studentId', 'password', 'role', 'isActive']
    const updates = {}
    
    if (firstName) updates.firstName = firstName
    if (lastName) updates.lastName = lastName
    if (course) updates.course = course
    if (yearLevel) updates.yearLevel = yearLevel
    if (phoneNumber !== undefined) updates.phoneNumber = phoneNumber
    if (bio !== undefined) updates.bio = bio
    
    const member = await MemberAccount.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    ).select('-password')
    
    if (!member) {
      return res.status(404).json({error: 'Member not found'})
    }
    
    res.status(200).json(member)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Get member's organizations
const getMyOrganizations = async (req, res) => {
  try {
    const memberships = await OrganizationMembership.find({
      memberId: req.user._id,
      isActive: true
    })
    .populate('organizationId', '-password')
    .sort({ joinedDate: -1 })
    
    const organizations = memberships.map(m => ({
      membership: {
        _id: m._id,
        position: m.position,
        joinedDate: m.joinedDate
      },
      organization: m.organizationId
    }))
    
    res.status(200).json(organizations)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Get organization details with all members (for members to view)
const getOrganizationDetails = async (req, res) => {
  const { orgId } = req.params
  
  if (!mongoose.Types.ObjectId.isValid(orgId)) {
    return res.status(400).json({error: 'Invalid organization ID'})
  }
  
  try {
    // Check if member belongs to this organization
    const membership = await OrganizationMembership.findOne({
      memberId: req.user._id,
      organizationId: orgId,
      isActive: true
    })
    
    if (!membership) {
      return res.status(403).json({error: 'You are not a member of this organization'})
    }
    
    // Get organization details
    const org = await OrganizationAccount.findById(orgId).select('-password')
    
    if (!org) {
      return res.status(404).json({error: 'Organization not found'})
    }
    
    // Get all members
    const memberships = await OrganizationMembership.find({
      organizationId: orgId,
      isActive: true
    })
    .populate('memberId', '-password')
    .sort({ position: 1, joinedDate: -1 })
    
    const members = memberships.map(m => ({
      membership: {
        _id: m._id,
        position: m.position,
        joinedDate: m.joinedDate
      },
      member: m.memberId
    }))
    
    res.status(200).json({
      organization: org,
      members: members,
      myPosition: membership.position
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Get single member details (for org admin viewing)
const getMemberDetails = async (req, res) => {
  const { memberId } = req.params
  
  if (!mongoose.Types.ObjectId.isValid(memberId)) {
    return res.status(404).json({error: 'Invalid member ID'})
  }
  
  try {
    const member = await MemberAccount.findById(memberId).select('-password')
    
    if (!member) {
      return res.status(404).json({error: 'Member not found'})
    }
    
    res.status(200).json(member)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Update member profile (org admin only - limited fields)
const updateMemberProfile = async (req, res) => {
  const { memberId } = req.params
  
  if (!mongoose.Types.ObjectId.isValid(memberId)) {
    return res.status(404).json({error: 'Invalid member ID'})
  }
  
  try {
    // Org admin can only update limited fields
    const { phoneNumber, bio } = req.body
    const updates = {}
    
    if (phoneNumber !== undefined) updates.phoneNumber = phoneNumber
    if (bio !== undefined) updates.bio = bio
    
    const member = await MemberAccount.findByIdAndUpdate(
      memberId,
      updates,
      { new: true, runValidators: true }
    ).select('-password')
    
    if (!member) {
      return res.status(404).json({error: 'Member not found'})
    }
    
    res.status(200).json(member)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

module.exports = {
  getMyProfile,
  updateMyProfile,
  getMyOrganizations,
  getOrganizationDetails,
  getMemberDetails,
  updateMemberProfile
}