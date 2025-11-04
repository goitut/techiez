import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext';

function LogInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = () => {
    login(() => {
      navigate(from, { replace: true});
    });
  };
  return (
    <div>
      <h2>Login Page</h2>
      <p>You must login to view the page at {from} </p>
      <button onClick={handleLogin}>Log In</button>
    </div>
  )
}

export default LogInPage