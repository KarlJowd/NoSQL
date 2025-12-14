import { useState } from 'react'
import { useSignup } from '../hooks/useSignup'
import { Link } from 'react-router-dom'

const MemberSignup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    studentId: '',
    firstName: '',
    lastName: '',
    course: '',
    yearLevel: ''
  })
  const { signup, error, isLoading } = useSignup('member')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await signup({
      ...formData,
      yearLevel: parseInt(formData.yearLevel)
    })
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Member Signup</h2>
        <p className="auth-subtitle">One MSU - Student Portal</p>
        
        <div className="form-row">
          <div className="form-group">
            <label>First Name:</label>
            <input 
              type="text" 
              name="firstName"
              onChange={handleChange} 
              value={formData.firstName}
              required
            />
          </div>

          <div className="form-group">
            <label>Last Name:</label>
            <input 
              type="text" 
              name="lastName"
              onChange={handleChange} 
              value={formData.lastName}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Student ID:</label>
          <input 
            type="text" 
            name="studentId"
            onChange={handleChange} 
            value={formData.studentId}
            placeholder="2021-00001"
            required
          />
        </div>

        <div className="form-group">
          <label>Institutional Email:</label>
          <input 
            type="email" 
            name="email"
            onChange={handleChange} 
            value={formData.email}
            placeholder="yourname@msu.edu"
            required
          />
        </div>

        <div className="form-group">
          <label>Course:</label>
          <input 
            type="text" 
            name="course"
            onChange={handleChange} 
            value={formData.course}
            placeholder="BS Computer Science"
            required
          />
        </div>

        <div className="form-group">
          <label>Year Level:</label>
          <select 
            name="yearLevel"
            onChange={handleChange} 
            value={formData.yearLevel}
            required
          >
            <option value="">Select year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
            <option value="5">5th Year</option>
          </select>
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input 
            type="password" 
            name="password"
            onChange={handleChange} 
            value={formData.password}
            placeholder="Min 8 chars, uppercase, lowercase, number, symbol"
            required
          />
        </div>

        <button disabled={isLoading} className="btn-primary">
          {isLoading ? 'Signing up...' : 'Sign Up'}
        </button>
        
        {error && <div className="error">{error}</div>}

        <div className="auth-links">
          <p>Already have an account? <Link to="/member/login">Login</Link></p>
        </div>
      </form>
    </div>
  )
}

export default MemberSignup
