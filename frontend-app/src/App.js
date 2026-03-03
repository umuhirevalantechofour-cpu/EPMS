import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Employee from './Pages/Employee';
import Department from './Pages/Department';
import Salary from './Pages/Salary';
import Logout from './Pages/Logout';
import Home from './Pages/Home';
import Report from './Pages/Report';
// import Login from './Pages/Login';

function App() {
  return (
    <div>
      <Router>
        <Routes>
         {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/home" element={<Home />} />
          <Route path="/employee" element={<Employee />} />
          <Route path="/department" element={<Department />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/Report" element={<Report />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
