import {BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Service from "./components/Services"
import Contact from "./components/Contact"
import NotFound from "./components/NotFound"
import Navbar from "./components/Navbar"
import Fooster from "./components/Fooster"
import UserList from "./components/UserList"
import UserDetails from "./components/UserDetails"
import Dashboard from "./components/dashboard/Dashboard"
import DashboardProfile from "./components/dashboard/DashboardProfile"
import DashboardSettings from "./components/dashboard/DashboardSettings"
import ProtectedRoute from "./components/accounts/ProtectedRoute"
import LogInPage from "./components/accounts/LogInPage"
import { AuthProvider } from "./components/accounts/AuthContext"

function App() {

  return (
  <AuthProvider>
      <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/about" element={<About />}/>
      <Route path="/services" element={<Service />}/>
      <Route path="/contact" element={<Contact />}/>
      <Route path="*" element={<NotFound />}/>
      <Route path="/users" element={<UserList />}/>
      <Route path="/users/:userId" element={<UserDetails />}/>
      <Route path="/login" element={<LogInPage />}/>
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }>
            <Route path="profile" element={<DashboardProfile /> } />
            <Route path="settings" element={<DashboardSettings /> } />
      </Route>
    </Routes>
    <Fooster />
  </Router>
  </AuthProvider>
  
  )
}

export default App
