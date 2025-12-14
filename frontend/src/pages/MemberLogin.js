import { useState } from 'react'
import { useLogin } from '../hooks/useLogin'
import { Link } from 'react-router-dom'

const MemberLogin = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, error, isLoading } = useLogin('member')

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(email, password)
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Member Login</h2>
        <p className="auth-subtitle">One MSU - Student Portal</p>
        
        <div className="form-group">
          <label>Institutional Email:</label>
          <input 
            type="email" 
            onChange={(e) => setEmail(e.target.value)} 
            value={email}
            placeholder="yourname@msu.edu"
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input 
            type="password" 
            onChange={(e) => setPassword(e.target.value)} 
            value={password}
            placeholder="Enter your password"
            required
          />
        </div>

        <button disabled={isLoading} className="btn-primary">
          {isLoading ? 'Logging in...' : 'Log In'}
        </button>
        
        {error && <div className="error">{error}</div>}

        <div className="auth-links">
          <p>Don't have an account? <Link to="/member/signup">Sign up</Link></p>
          <p>Organization? <Link to="/org/login">Login here</Link></p>
        </div>
      </form>
    </div>
  )
}

export default MemberLogin
