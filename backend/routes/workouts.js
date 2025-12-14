const express = require('express')
const {
  getMyProfile,
  updateMyProfile,
  getMyOrganizations,
  getOrganizationDetails,
  getMemberDetails,
  updateMemberProfile
} = require('../controllers/workoutController')
const { requireAuth, requireMember, requireOrgAdmin } = require('../middleware/requireAuth')

const router = express.Router()

// Member routes (require MEMBER role)
router.get('/me', requireAuth, requireMember, getMyProfile)
router.patch('/me', requireAuth, requireMember, updateMyProfile)
router.get('/me/organizations', requireAuth, requireMember, getMyOrganizations)

// Get organization details with all members (for members to view)
router.get('/organizations/:orgId', requireAuth, requireMember, getOrganizationDetails)

// Organization admin routes for viewing/editing members
router.get('/:memberId', requireAuth, requireOrgAdmin, getMemberDetails)
router.patch('/:memberId', requireAuth, requireOrgAdmin, updateMemberProfile)

module.exports = router
