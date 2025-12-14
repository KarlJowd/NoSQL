const express = require('express')
const {
  getMyOrganization,
  updateMyOrganization,
  getOrganizationMembers,
  getOrganizationMemberDetails,
  addMemberToOrganization,
  removeMemberFromOrganization,
  updateMemberPosition
} = require('../controllers/organizationController')
const { requireAuth, requireOrgAdmin } = require('../middleware/requireAuth')

const router = express.Router()

// All routes require ORG_ADMIN role
router.use(requireAuth)
router.use(requireOrgAdmin)

// Organization profile routes
router.get('/me', getMyOrganization)
router.patch('/me', updateMyOrganization)

// Member management routes
router.get('/me/members', getOrganizationMembers)
router.get('/me/members/:memberId', getOrganizationMemberDetails)
router.post('/me/members', addMemberToOrganization)
router.delete('/me/members/:membershipId', removeMemberFromOrganization)
router.patch('/me/members/:membershipId/position', updateMemberPosition)

module.exports = router
