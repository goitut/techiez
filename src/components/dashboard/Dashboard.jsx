import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../accounts/AuthContext';

function Dashboard() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(() => {
      navigate('/');
    })
  }
  
  // Helper function to determine if a link is active
  const isActive = (path) => {
    return location.pathname === `/dashboard/${path}`;
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Sidebar Navigation */}
      <nav className="w-64 border-r border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-800 mb-8">Welcome to the Dashboard {user.name}</h3>
        <div className="space-y-2">
          <Link 
            to="profile" 
            className={`block py-2.5 px-4 rounded transition duration-200 ${isActive('profile') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
          >
            My Profile
          </Link>
          <Link 
            to="settings" 
            className={`block py-2.5 px-4 rounded transition duration-200 ${isActive('settings') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`}
          >
            Settings
          </Link>
          <button onClick={handleLogout}></button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-grow p-8">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard