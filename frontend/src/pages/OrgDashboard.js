import { useState, useEffect } from 'react'
import { useAuthContext } from '../hooks/useAuthContext'

const OrgDashboard = () => {
  const { user } = useAuthContext()
  const [organization, setOrganization] = useState(null)
  const [members, setMembers] = useState([])
  const [selectedMember, setSelectedMember] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({})
  const [showAddMember, setShowAddMember] = useState(false)
  const [showPasswordChange, setShowPasswordChange] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: ''
  })
  const [addMemberData, setAddMemberData] = useState({
    email: '',
    studentId: '',
    position: 'Member'
  })
  const [editingPosition, setEditingPosition] = useState(null)
  const [newPosition, setNewPosition] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    fetchOrganization()
    fetchMembers()
  }, [])

  const fetchOrganization = async () => {
    const response = await fetch('/api/orgs/me', {
      headers: { 'Authorization': `Bearer ${user.token}` }
    })
    const json = await response.json()
    if (response.ok) {
      setOrganization(json)
      setEditData(json)
    }
  }

  const fetchMembers = async () => {
    const response = await fetch('/api/orgs/me/members', {
      headers: { 'Authorization': `Bearer ${user.token}` }
    })
    const json = await response.json()
    if (response.ok) setMembers(json)
  }

  const handleUpdateOrg = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const response = await fetch('/api/orgs/me', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify(editData)
    })
    const json = await response.json()

    if (response.ok) {
      setOrganization(json)
      setSuccess('Organization updated successfully!')
      setIsEditing(false)
    } else {
      setError(json.error)
    }
  }

  const handleAddMember = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!addMemberData.email && !addMemberData.studentId) {
      setError('Please provide either email or student ID')
      return
    }

    const response = await fetch('/api/orgs/me/members', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify(addMemberData)
    })
    const json = await response.json()

    if (response.ok) {
      setSuccess(json.message)
      setShowAddMember(false)
      setAddMemberData({ email: '', studentId: '', position: 'Member' })
      fetchMembers()
    } else {
      setError(json.error)
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const response = await fetch('/api/orgs/me', {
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

  const handleUpdatePosition = async (membershipId) => {
    setError(null)
    setSuccess(null)

    const response = await fetch(`/api/orgs/me/members/${membershipId}/position`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify({ position: newPosition })
    })
    const json = await response.json()

    if (response.ok) {
      setSuccess('Position updated successfully!')
      setEditingPosition(null)
      setNewPosition('')
      fetchMembers()
    } else {
      setError(json.error)
    }
  }

  const handleRemoveMember = async (membershipId) => {
    if (!window.confirm('Are you sure you want to remove this member?')) return

    const response = await fetch(`/api/orgs/me/members/${membershipId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${user.token}` }
    })

    if (response.ok) {
      setSuccess('Member removed successfully!')
      fetchMembers()
      setSelectedMember(null)
    } else {
      const json = await response.json()
      setError(json.error)
    }
  }

  if (!organization) return <div className="loading">Loading...</div>

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{organization.organizationName}</h1>
        <p className="subtitle">Organization Dashboard</p>
      </div>

      <div className="dashboard-content">
        {/* Organization Profile */}
        <section className="card">
          <div className="card-header">
            <h2>Organization Profile</h2>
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
                <span>{organization.organizationName}</span>
              </div>
              <div className="profile-item">
                <span className="label">Code:</span>
                <span>{organization.organizationCode}</span>
              </div>
              <div className="profile-item">
                <span className="label">Email:</span>
                <span>{organization.email}</span>
              </div>
              <div className="profile-item">
                <span className="label">Category:</span>
                <span>{organization.category}</span>
              </div>
              <div className="profile-item">
                <span className="label">Established:</span>
                <span>{organization.establishedYear || 'Not set'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Contact Email:</span>
                <span>{organization.contactEmail || 'Not set'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Contact Number:</span>
                <span>{organization.contactNumber || 'Not set'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Office Location:</span>
                <span>{organization.officeLocation || 'Not set'}</span>
              </div>
              <div className="profile-item">
                <span className="label">Description:</span>
                <span>{organization.description || 'No description'}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdateOrg} className="profile-edit">
              <div className="form-group">
                <label>Organization Name:</label>
                <input 
                  type="text" 
                  value={editData.organizationName} 
                  onChange={(e) => setEditData({...editData, organizationName: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Category:</label>
                <select 
                  value={editData.category} 
                  onChange={(e) => setEditData({...editData, category: e.target.value})}
                >
                  <option value="Academic">Academic</option>
                  <option value="Sports">Sports</option>
                  <option value="Arts">Arts</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Religious">Religious</option>
                  <option value="Service">Service</option>
                  <option value="Special Interest">Special Interest</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea 
                  value={editData.description || ''} 
                  onChange={(e) => setEditData({...editData, description: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Established Year:</label>
                <input 
                  type="number" 
                  value={editData.establishedYear || ''} 
                  onChange={(e) => setEditData({...editData, establishedYear: parseInt(e.target.value)})}
                />
              </div>
              <div className="form-group">
                <label>Contact Email:</label>
                <input 
                  type="email" 
                  value={editData.contactEmail || ''} 
                  onChange={(e) => setEditData({...editData, contactEmail: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Contact Number:</label>
                <input 
                  type="text" 
                  value={editData.contactNumber || ''} 
                  onChange={(e) => setEditData({...editData, contactNumber: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Office Location:</label>
                <input 
                  type="text" 
                  value={editData.officeLocation || ''} 
                  onChange={(e) => setEditData({...editData, officeLocation: e.target.value})}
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

        {/* Members List */}
        <section className="card">
          <div className="card-header">
            <h2>Members ({members.length})</h2>
            <button onClick={() => setShowAddMember(true)} className="btn-primary">
              Add Member
            </button>
          </div>

          {/* Add Member Form */}
          {showAddMember && (
            <div className="add-member-form">
              <h3>Add New Member</h3>
              <form onSubmit={handleAddMember}>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={addMemberData.email}
                    onChange={(e) => setAddMemberData({...addMemberData, email: e.target.value, studentId: ''})}
                    placeholder="member@msuiit.edu.ph"
                    disabled={!!addMemberData.studentId}
                  />
                </div>
                <div className="form-group">
                  <p style={{textAlign: 'center', margin: '10px 0', color: '#999'}}>OR</p>
                </div>
                <div className="form-group">
                  <label>Student ID:</label>
                  <input
                    type="text"
                    value={addMemberData.studentId}
                    onChange={(e) => setAddMemberData({...addMemberData, studentId: e.target.value, email: ''})}
                    placeholder="2021-12345"
                    disabled={!!addMemberData.email}
                  />
                </div>
                <div className="form-group">
                  <label>Position:</label>
                  <select
                    value={addMemberData.position}
                    onChange={(e) => setAddMemberData({...addMemberData, position: e.target.value})}
                  >
                    <option value="Member">Member</option>
                    <option value="Officer">Officer</option>
                    <option value="Treasurer">Treasurer</option>
                    <option value="Secretary">Secretary</option>
                    <option value="Vice President">Vice President</option>
                    <option value="President">President</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-primary">Add Member</button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setShowAddMember(false)
                      setAddMemberData({ email: '', studentId: '', position: 'Member' })
                      setError(null)
                    }} 
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {members.length === 0 ? (
            <p className="no-data">No members yet.</p>
          ) : (
            <div className="members-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Student ID</th>
                    <th>Course</th>
                    <th>Position</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map(({membership, member}) => (
                    <tr key={membership._id}>
                      <td>{member.firstName} {member.lastName}</td>
                      <td>{member.studentId}</td>
                      <td>{member.course}</td>
                      <td>
                        {editingPosition === membership._id ? (
                          <div style={{display: 'flex', gap: '5px'}}>
                            <select
                              value={newPosition}
                              onChange={(e) => setNewPosition(e.target.value)}
                              className="position-select"
                            >
                              <option value="Member">Member</option>
                              <option value="Officer">Officer</option>
                              <option value="Treasurer">Treasurer</option>
                              <option value="Secretary">Secretary</option>
                              <option value="Vice President">Vice President</option>
                              <option value="President">President</option>
                            </select>
                            <button 
                              onClick={() => handleUpdatePosition(membership._id)}
                              className="btn-small"
                            >
                              ✓
                            </button>
                            <button 
                              onClick={() => {setEditingPosition(null); setNewPosition('')}}
                              className="btn-small"
                            >
                              ✗
                            </button>
                          </div>
                        ) : (
                          <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                            {membership.position}
                            <button 
                              onClick={() => {
                                setEditingPosition(membership._id)
                                setNewPosition(membership.position)
                              }}
                              className="btn-small"
                              style={{padding: '2px 6px', fontSize: '0.8em'}}
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </td>
                      <td>
                        <button 
                          onClick={() => setSelectedMember({membership, member})} 
                          className="btn-small"
                        >
                          View
                        </button>
                        <button 
                          onClick={() => handleRemoveMember(membership._id)} 
                          className="btn-small btn-danger"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Member Details Modal */}
        {selectedMember && (
          <div className="modal" onClick={() => setSelectedMember(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Member Details</h2>
              <div className="profile-view">
                <div className="profile-item">
                  <span className="label">Name:</span>
                  <span>{selectedMember.member.firstName} {selectedMember.member.lastName}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Student ID:</span>
                  <span>{selectedMember.member.studentId}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Email:</span>
                  <span>{selectedMember.member.email}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Course:</span>
                  <span>{selectedMember.member.course}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Year Level:</span>
                  <span>{selectedMember.member.yearLevel}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Phone:</span>
                  <span>{selectedMember.member.phoneNumber || 'Not set'}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Bio:</span>
                  <span>{selectedMember.member.bio || 'No bio'}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Position:</span>
                  <span>{selectedMember.membership.position}</span>
                </div>
                <div className="profile-item">
                  <span className="label">Joined:</span>
                  <span>{new Date(selectedMember.membership.joinedDate).toLocaleDateString()}</span>
                </div>
              </div>
              <button onClick={() => setSelectedMember(null)} className="btn-secondary">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrgDashboard
