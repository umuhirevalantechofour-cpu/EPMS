import React from 'react'
import './Header.css'

function Header() {
  return (
    <div className='one'>
        <a href='/create' className='onee' style={{ fontSize: '35px'}}>EPMS</a>
        <a href='/home' className='home-link' style={{ fontSize: '20px'}}>Home</a>
      <a href='/employee' style={{ fontSize: '20px'}}>Employee</a>
      <a href='/department' style={{ fontSize: '20px'}}>Department</a>
     <a href='/salary' style={{ fontSize: '20px'}}>Salary</a>
     <a href='/Report' style={{ fontSize: '20px'}}>Report</a>
     <a href='/logout' style={{ fontSize: '20px'}}>Logout</a>

    </div>
  )
}


export default Header
