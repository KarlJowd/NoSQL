import { useState } from 'react'
import { useSignup } from '../hooks/useSignup'
import { Link } from 'react-router-dom'

const OrgSignup = () => {
  const [formData, setFormData] = useState({
    organizationName: '',
    organizationCode: '',
    email: '',
    password: '',
    category: 'Academic',
    description: '',
    establishedYear: '',
    contactEmail: '',
    contactNumber: '',
    officeLocation: ''
  })

  const { signup, error, isLoading } = useSignup('org')

  const handleSubmit = async (e) => {
    e.preventDefault()
    await signup(formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Organization Signup</h2>
        <p className="subtitle">Register your organization</p>

        <div className="form-group">
          <label>Organization Name: *</label>
          <input
            type="text"
            name="organizationName"
            value={formData.organizationName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Organization Code: *</label>
          <input
            type="text"
            name="organizationCode"
            value={formData.organizationCode}
            onChange={handleChange}
            placeholder="e.g., CS-SOC"
            required
          />
          <small>Unique code for your organization (uppercase letters and dashes)</small>
        </div>

        <div className="form-group">
          <label>Email: *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="org@university.edu"
            required
          />
        </div>

        <div className="form-group">
          <label>Password: *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category: *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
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
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Brief description of your organization"
          />
        </div>

        <div className="form-group">
          <label>Established Year:</label>
          <input
            type="number"
            name="establishedYear"
            value={formData.establishedYear}
            onChange={handleChange}
            placeholder="e.g., 2015"
          />
        </div>

        <div className="form-group">
          <label>Contact Email:</label>
          <input
            type="email"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="contact@org.com"
          />
        </div>

        <div className="form-group">
          <label>Contact Number:</label>
          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="+63 XXX XXX XXXX"
          />
        </div>

        <div className="form-group">
          <label>Office Location:</label>
          <input
            type="text"
            name="officeLocation"
            value={formData.officeLocation}
            onChange={handleChange}
            placeholder="Building, Room"
          />
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary">
          {isLoading ? 'Signing up...' : 'Sign Up'}
        </button>

        {error && <div className="error">{error}</div>}

        <div className="auth-links">
          <p>Already have an account? <Link to="/org/login">Login</Link></p>
          <p>Are you a student? <Link to="/member/login">Member Login</Link></p>
        </div>
      </form>
    </div>
  )
}

export default OrgSignup
