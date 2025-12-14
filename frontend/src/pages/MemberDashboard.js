import { useState, useEffect } from 'react'
import { useAuthContext } from '../hooks/useAuthContext'

const MemberDashboard = () => {
  const { user } = useAuthContext()
  const [profile, setProfile] = useState(null)
  const [organizations, setOrganizations] = useState([])
  const [selectedOrg, setSelectedOrg] = useState(null)
  const [orgDetails, setOrgDetails] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({})
  const [showPasswordChange, setShowPasswordChange] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: ''
  })
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    fetchProfile()
    fetchOrganizations()
  }, [])

  const fetchProfile = async () => {
    const response = await fetch('/api/members/me', {
      headers: { 'Authorization': `Bearer ${user.token}` }
    })
    const json = await response.json()
    if (response.ok) {
      setProfile(json)
      setEditData(json)
    }
  }

  const fetchOrganizations = async () => {
    const response = await fetch('/api/members/me/organizations', {
      headers: { 'Authorization': `Bearer ${user.token}` }
    })
    const json = await response.json()
    if (response.ok) setOrganizations(json)
  }

  const fetchOrgDetails = async (orgId) => {
    const response = await fetch(`/api/members/organizations/${orgId}`, {
      headers: { 'Authorization': `Bearer ${user.token}` }
    })
    const json = await response.json()
    if (response.ok) {
      setOrgDetails(json)
      setSelectedOrg(orgId)
    } else {
      setError(json.error)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const response = await fetch('/api/members/me', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify(editData)
    })
    const json = await response.json()

    if (response.ok) {
      setProfile(json)
      setSuccess('Profile updated successfully!')
      setIsEditing(false)
    } else {
      setError(json.error)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const response = await fetch('/api/members/me', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify(passwordData)
    })
    const json = await response.json()

    if (response.ok) {
      setSuccess('Password changed successfully!')
      setShowPasswordChange(false)
      setPasswordData({ currentPassword: '', newPassword: '' })
    } else {
      setError(json.error)
    }
  }

  if (!profile) return <div className="loading">Loading...</div>

  // Show organization details view
  if (selectedOrg && orgDetails) {
    const officers = orgDetails.members.filter(m => 
      ['President', 'Vice President', 'Secretary', 'Treasurer', 'Officer'].includes(m.membership.position)
    )
    const regularMembers = orgDetails.members.filter(m => 
      m.membership.position === 'Member'
    )

    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <button onClick={() => {setSelectedOrg(null); setOrgDetails(null)}} className="btn-secondary">
            ← Back to Dashboard
          </button>
          <h1>{orgDetails.organization.organizationName}</h1>
          <p className="subtitle">Your Position: {orgDetails.myPosition}</p>
        </div>

        <div className="dashboard-content">
          {/* Organization Info */}
          <section className="card">
            <h2>Organization Details</h2>
            <div className="profile-view">
              <div className="profile-item">
                <span className="label">Code:</span>
                <span>{orgDetails.organization.organizationCode}</span>
              </div>
              <div className="profile-item">
                <span className="label">Category:</span>
                <span>{orgDetails.organization.category}</span>
              </div>
              <div className="profile-item">
                <span className="label">Email:</span>
                <span>{orgDetails.organization.email}</span>
              </div>
              <div className="profile-item">
                <span className="label">Established:</span>
                <span>{orgDetails.organization.establishedYear || 'N/A'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Contact:</span>
                <span>{orgDetails.organization.contactEmail || 'N/A'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Office:</span>
                <span>{orgDetails.organization.officeLocation || 'N/A'}</span>
              </div>
              <div className="profile-item" style={{gridColumn: '1 / -1'}}>
                <span className="label">Description:</span>
                <span>{orgDetails.organization.description || 'No description'}</span>
              </div>
            </div>
          </section>

          {/* Officers */}
          {officers.length > 0 && (
            <section className="card">
              <h2>Officers ({officers.length})</h2>
              <div className="members-grid">
                {officers.map(({membership, member}) => (
                  <div key={membership._id} className="member-card officer-card">
                    <div className="member-name">{member.firstName} {member.lastName}</div>
                    <div className="member-position">{membership.position}</div>
                    <div className="member-info">
                      <small>{member.course} - Year {member.yearLevel}</small>
                    </div>
                    <div className="member-info">
                      <small>Student ID: {member.studentId}</small>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Regular Members */}
          <section className="card">
            <h2>Members ({regularMembers.length})</h2>
            <div className="members-grid">
              {regularMembers.map(({membership, member}) => (
                <div key={membership._id} className="member-card">
                  <div className="member-name">{member.firstName} {member.lastName}</div>
                  <div className="member-info">
                    <small>{member.course} - Year {member.yearLevel}</small>
                  </div>
                  <div className="member-info">
                    <small>Student ID: {member.studentId}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {profile.firstName}!</h1>
        <p className="subtitle">Member Dashboard</p>
      </div>

      <div className="dashboard-content">
        {/* Profile Section */}
        <section className="card">
          <div className="card-header">
            <h2>My Profile</h2>
            <div>
              {!isEditing && !showPasswordChange && (
                <>
                  <button onClick={() => setIsEditing(true)} className="btn-secondary" style={{marginRight: '10px'}}>
                    Edit Profile
                  </button>
                  <button onClick={() => setShowPasswordChange(true)} className="btn-secondary">
                    Change Password
                  </button>
                </>
              )}
            </div>
          </div>

          {showPasswordChange ? (
            <form onSubmit={handlePasswordChange} className="profile-edit">
              <div className="form-group">
                <label>Current Password:</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>New Password:</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  required
                />
                <small>Must be at least 8 characters with uppercase, lowercase, number, and special character</small>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Change Password</button>
                <button 
                  type="button" 
                  onClick={() => {
                    setShowPasswordChange(false)
                    setPasswordData({ currentPassword: '', newPassword: '' })
                    setError(null)
                  }} 
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : !isEditing ? (
            <div className="profile-view">
              <div className="profile-item">
                <span className="label">Name:</span>
                <span>{profile.firstName} {profile.lastName}</span>
              </div>
              <div className="profile-item">
                <span className="label">Student ID:</span>
                <span>{profile.studentId}</span>
              </div>
              <div className="profile-item">
                <span className="label">Email:</span>
                <span>{profile.email}</span>
              </div>
              <div className="profile-item">
                <span className="label">Course:</span>
                <span>{profile.course}</span>
              </div>
              <div className="profile-item">
                <span className="label">Year Level:</span>
                <span>{profile.yearLevel}</span>
              </div>
              <div className="profile-item">
                <span className="label">Phone:</span>
                <span>{profile.phoneNumber || 'Not set'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Bio:</span>
                <span>{profile.bio || 'No bio yet'}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="profile-edit">
              <div className="form-group">
                <label>First Name:</label>
                <input 
                  type="text" 
                  value={editData.firstName} 
                  onChange={(e) => setEditData({...editData, firstName: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Last Name:</label>
                <input 
                  type="text" 
                  value={editData.lastName} 
                  onChange={(e) => setEditData({...editData, lastName: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Course:</label>
                <input 
                  type="text" 
                  value={editData.course} 
                  onChange={(e) => setEditData({...editData, course: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Year Level:</label>
                <select 
                  value={editData.yearLevel} 
                  onChange={(e) => setEditData({...editData, yearLevel: parseInt(e.target.value)})}
                >
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="5">5th Year</option>
                </select>
              </div>
              <div className="form-group">
                <label>Phone Number:</label>
                <input 
                  type="text" 
                  value={editData.phoneNumber || ''} 
                  onChange={(e) => setEditData({...editData, phoneNumber: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Bio:</label>
                <textarea 
                  value={editData.bio || ''} 
                  onChange={(e) => setEditData({...editData, bio: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Save Changes</button>
                <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
        </section>

        {/* Organizations Section */}
        <section className="card">
          <h2>My Organizations</h2>
          {organizations.length === 0 ? (
            <p className="no-data">You are not a member of any organization yet.</p>
          ) : (
            <div className="org-list">
              {organizations.map(({membership, organization}) => (
                <div 
                  key={membership._id} 
                  className="org-card clickable"
                  onClick={() => fetchOrgDetails(organization._id)}
                  style={{cursor: 'pointer'}}
                >
                  <h3>{organization.organizationName}</h3>
                  <p><strong>Code:</strong> {organization.organizationCode}</p>
                  <p><strong>Position:</strong> {membership.position}</p>
                  <p><strong>Category:</strong> {organization.category}</p>
                  <p className="description">{organization.description}</p>
                  <p className="date">Joined: {new Date(membership.joinedDate).toLocaleDateString()}</p>
                  <div style={{marginTop: '10px', color: 'var(--primary)', fontWeight: 500}}>
                    Click to view details →
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default MemberDashboard
