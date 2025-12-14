import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthContext } from './hooks/useAuthContext'

// pages & components
import MemberLogin from './pages/MemberLogin'
import MemberSignup from './pages/MemberSignup'
import MemberDashboard from './pages/MemberDashboard'
import OrgLogin from './pages/OrgLogin'
import OrgSignup from './pages/OrgSignup'
import OrgDashboard from './pages/OrgDashboard'
import Navbar from './components/Navbar'

function App() {
  const { user } = useAuthContext()

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <div className="pages">
          <Routes>
            {/* Default route - redirect based on auth */}
            <Route 
              path="/" 
              element={
                user 
                  ? user.role === 'MEMBER' 
                    ? <Navigate to="/member/dashboard" />
                    : <Navigate to="/org/dashboard" />
                  : <Navigate to="/member/login" />
              } 
            />

            {/* Member routes */}
            <Route 
              path="/member/login" 
              element={!user ? <MemberLogin /> : <Navigate to="/" />} 
            />
            <Route 
              path="/member/signup" 
              element={!user ? <MemberSignup /> : <Navigate to="/" />} 
            />
            <Route 
              path="/member/dashboard" 
              element={
                user && user.role === 'MEMBER' 
                  ? <MemberDashboard /> 
                  : <Navigate to="/member/login" />
              } 
            />

            {/* Organization routes */}
            <Route 
              path="/org/login" 
              element={!user ? <OrgLogin /> : <Navigate to="/" />} 
            />
            <Route 
              path="/org/signup" 
              element={!user ? <OrgSignup /> : <Navigate to="/" />} 
            />
            <Route 
              path="/org/dashboard" 
              element={
                user && user.role === 'ORG_ADMIN' 
                  ? <OrgDashboard /> 
                  : <Navigate to="/org/login" />
              } 
            />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
