import { Link } from 'react-router-dom'
import { useLogout } from '../hooks/useLogout'
import { useAuthContext } from '../hooks/useAuthContext'

const Navbar = () => {
  const { logout } = useLogout()
  const { user } = useAuthContext()

  const handleClick = () => {
    logout()
  }

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>One MSU</h1>
          <p className="subtitle">Student Portal</p>
        </Link>
        <nav>
          {user && (
            <div className="nav-user">
              <span className="user-info">
                {user.role === 'MEMBER' ? '👤 Member' : '🏢 Organization'} | {user.email}
              </span>
              <button onClick={handleClick} className="btn-logout">Log out</button>
            </div>
          )}
          {!user && (
            <div className="nav-links">
              <Link to="/member/login">Member Login</Link>
              <Link to="/org/login">Org Login</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar