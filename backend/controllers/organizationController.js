const OrganizationAccount = require('../models/workoutModel')
const OrganizationMembership = require('../models/organizationMembershipModel')
const MemberAccount = require('../models/userModel')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')

// ============ ORGANIZATION PROFILE OPERATIONS ============

// Get current organization's profile
const getMyOrganization = async (req, res) => {
  try {
    const org = await OrganizationAccount.findById(req.user._id).select('-password')
    
    if (!org) {
      return res.status(404).json({error: 'Organization not found'})
    }
    
    res.status(200).json(org)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Update current organization's profile
const updateMyOrganization = async (req, res) => {
  try {
    const { 
      organizationName, 
      description, 
      category, 
      establishedYear,
      contactEmail,
      contactNumber,
      officeLocation,
      currentPassword,
      newPassword
    } = req.body
    
    const org = await OrganizationAccount.findById(req.user._id)
    
    if (!org) {
      return res.status(404).json({error: 'Organization not found'})
    }
    
    // If changing password, verify current password
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({error: 'Current password is required to change password'})
      }
      
      const match = await bcrypt.compare(currentPassword, org.password)
      if (!match) {
        return res.status(400).json({error: 'Current password is incorrect'})
      }
      
      // Validate new password
      if (!validator.isStrongPassword(newPassword)) {
        return res.status(400).json({error: 'New password must be at least 8 characters with uppercase, lowercase, number, and special character'})}
      
      const salt = await bcrypt.genSalt(10)
      org.password = await bcrypt.hash(newPassword, salt)
    }
    
    // Update other fields
    if (organizationName) org.organizationName = organizationName
    if (description !== undefined) org.description = description
    if (category) org.category = category
    if (establishedYear) org.establishedYear = establishedYear
    if (contactEmail !== undefined) org.contactEmail = contactEmail
    if (contactNumber !== undefined) org.contactNumber = contactNumber
    if (officeLocation !== undefined) org.officeLocation = officeLocation
    
    await org.save()
    
    const updatedOrg = org.toObject()
    delete updatedOrg.password
    
    res.status(200).json(updatedOrg)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// ============ MEMBERSHIP MANAGEMENT ============

// Get all members of the organization
const getOrganizationMembers = async (req, res) => {
  try {
    const memberships = await OrganizationMembership.find({
      organizationId: req.user._id,
      isActive: true
    })
    .populate('memberId', '-password')
    .sort({ joinedDate: -1 })
    
    const members = memberships.map(m => ({
      membership: {
        _id: m._id,
        position: m.position,
        joinedDate: m.joinedDate,
        isActive: m.isActive
      },
      member: m.memberId
    }))
    
    res.status(200).json(members)
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Get single member details in organization
const getOrganizationMemberDetails = async (req, res) => {
  const { memberId } = req.params
  
  if (!mongoose.Types.ObjectId.isValid(memberId)) {
    return res.status(404).json({error: 'Invalid member ID'})
  }
  
  try {
    const membership = await OrganizationMembership.findOne({
      memberId,
      organizationId: req.user._id,
      isActive: true
    }).populate('memberId', '-password')
    
    if (!membership) {
      return res.status(404).json({error: 'Member not found in this organization'})
    }
    
    res.status(200).json({
      membership: {
        _id: membership._id,
        position: membership.position,
        joinedDate: membership.joinedDate,
        isActive: membership.isActive
      },
      member: membership.memberId
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Add a member to organization
const addMemberToOrganization = async (req, res) => {
  const { email, studentId, position } = req.body
  
  if (!email && !studentId) {
    return res.status(400).json({error: 'Email or Student ID is required'})
  }
  
  try {
    // Find member by email or studentId
    let member
    if (email) {
      member = await MemberAccount.findOne({ email })
    } else if (studentId) {
      member = await MemberAccount.findOne({ studentId })
    }
    
    if (!member) {
      return res.status(404).json({error: 'Member not found. Please check the email or student ID.'})
    }
    
    const membership = await OrganizationMembership.addMember(
      member._id,
      req.user._id,
      position || 'Member'
    )
    
    await membership.populate('memberId', '-password')
    
    res.status(201).json({
      message: 'Member added successfully',
      membership: {
        _id: membership._id,
        position: membership.position,
        joinedDate: membership.joinedDate,
        isActive: membership.isActive
      },
      member: membership.memberId
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Remove/deactivate a member from organization
const removeMemberFromOrganization = async (req, res) => {
  const { membershipId } = req.params
  
  if (!mongoose.Types.ObjectId.isValid(membershipId)) {
    return res.status(404).json({error: 'Invalid membership ID'})
  }
  
  try {
    // Verify the membership belongs to this organization
    const membership = await OrganizationMembership.findOne({
      _id: membershipId,
      organizationId: req.user._id
    })
    
    if (!membership) {
      return res.status(404).json({error: 'Membership not found in this organization'})
    }
    
    const deactivatedMembership = await OrganizationMembership.deactivateMembership(
      membershipId,
      req.user._id
    )
    
    res.status(200).json({
      message: 'Member removed from organization successfully',
      membership: deactivatedMembership
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

// Update member's position in organization
const updateMemberPosition = async (req, res) => {
  const { membershipId } = req.params
  const { position } = req.body
  
  if (!mongoose.Types.ObjectId.isValid(membershipId)) {
    return res.status(404).json({error: 'Invalid membership ID'})
  }
  
  try {
    const membership = await OrganizationMembership.findOneAndUpdate(
      { 
        _id: membershipId, 
        organizationId: req.user._id,
        isActive: true
      },
      { position },
      { new: true, runValidators: true }
    ).populate('memberId', '-password')
    
    if (!membership) {
      return res.status(404).json({error: 'Active membership not found in this organization'})
    }
    
    res.status(200).json({
      message: 'Member position updated successfully',
      membership
    })
  } catch (error) {
    res.status(400).json({error: error.message})
  }
}

module.exports = {
  getMyOrganization,
  updateMyOrganization,
  getOrganizationMembers,
  getOrganizationMemberDetails,
  addMemberToOrganization,
  removeMemberFromOrganization,
  updateMemberPosition
}
