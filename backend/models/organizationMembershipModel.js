const mongoose = require('mongoose')

const Schema = mongoose.Schema

const organizationMembershipSchema = new Schema({
  memberId: {
    type: Schema.Types.ObjectId,
    ref: 'MemberAccount',
    required: true
  },
  organizationId: {
    type: Schema.Types.ObjectId,
    ref: 'OrganizationAccount',
    required: true
  },
  joinedDate: {
    type: Date,
    default: Date.now
  },
  position: {
    type: String,
    default: 'Member',
    enum: ['Member', 'Officer', 'President', 'Vice President', 'Secretary', 'Treasurer']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  deactivatedDate: {
    type: Date
  },
  deactivatedBy: {
    type: Schema.Types.ObjectId,
    ref: 'OrganizationAccount'
  }
}, { timestamps: true })

// Compound index to ensure a member can only have one active membership per organization
organizationMembershipSchema.index({ memberId: 1, organizationId: 1, isActive: 1 })

// Static method to add a member to an organization
organizationMembershipSchema.statics.addMember = async function(memberId, organizationId, position = 'Member') {
  // Check if active membership already exists
  const existingMembership = await this.findOne({
    memberId,
    organizationId,
    isActive: true
  })

  if (existingMembership) {
    throw Error('Member is already active in this organization')
  }

  const membership = await this.create({
    memberId,
    organizationId,
    position,
    isActive: true
  })

  return membership
}

// Static method to deactivate a membership
organizationMembershipSchema.statics.deactivateMembership = async function(membershipId, deactivatedBy) {
  const membership = await this.findById(membershipId)

  if (!membership) {
    throw Error('Membership not found')
  }

  if (!membership.isActive) {
    throw Error('Membership is already deactivated')
  }

  membership.isActive = false
  membership.deactivatedDate = new Date()
  membership.deactivatedBy = deactivatedBy
  
  await membership.save()
  return membership
}

// Static method to reactivate a membership
organizationMembershipSchema.statics.reactivateMembership = async function(membershipId) {
  const membership = await this.findById(membershipId)

  if (!membership) {
    throw Error('Membership not found')
  }

  if (membership.isActive) {
    throw Error('Membership is already active')
  }

  membership.isActive = true
  membership.deactivatedDate = null
  membership.deactivatedBy = null
  
  await membership.save()
  return membership
}

module.exports = mongoose.model('OrganizationMembership', organizationMembershipSchema)
