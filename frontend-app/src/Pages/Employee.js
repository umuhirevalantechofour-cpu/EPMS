import React, { useState, useEffect } from 'react'
import './Department.css'
import './Employee.css'

function Employee() {
  const [employees, setEmployees] = useState([])
  const [formData, setFormData] = useState({
    employeeNumber: '',
    firstName: '',
    lastName: '',
    position: '',
    address: '',
    telephone: '',
    gender: '',
    hiredDate: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  useEffect(() => {
    fetchEmployees()
  }, [])

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/get-employees')
      const data = await res.json()
      setEmployees(data)
    } catch (err) {
      console.error(err)
    }
  }

  // Form change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Submit new employee
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch('http://localhost:5000/create-employees/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      setFormData({
        employeeNumber: '',
        firstName: '',
        lastName: '',
        position: '',
        address: '',
        telephone: '',
        gender: '',
        hiredDate: ''
      })
      fetchEmployees()
    } catch (err) {
      console.error(err)
    }
  }

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/delete-employee/${id}`, { method: 'DELETE' })
      fetchEmployees()
    } catch (err) {
      console.error(err)
    }
  }

  // Start editing
  const startEdit = (emp) => {
    setEditingId(emp.id)
    setEditData({ ...emp })
  }

  // Edit change
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  // Save edit
  const saveEdit = async () => {
    try {
      await fetch(`http://localhost:5000/update-employee/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData)
      })
      setEditingId(null)
      fetchEmployees()
    } catch (err) {
      console.error(err)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  return (
    <div className='department-page'>
      <div className='employee-wrapper'>
        {/* Add Employee Form */}
        <form className='employee-form' onSubmit={handleSubmit}>
          <h2>Add New Employee</h2>
          <input type="text" placeholder="Employee Number" name="employeeNumber" value={formData.employeeNumber} onChange={handleChange} />
          <input type="text" placeholder="First Name" name="firstName" value={formData.firstName} onChange={handleChange} />
          <input type="text" placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
          <input type="text" placeholder="Position" name="position" value={formData.position} onChange={handleChange} />
          <input type="text" placeholder="Address" name="address" value={formData.address} onChange={handleChange} />
          <input type="tel" placeholder="Telephone" name="telephone" value={formData.telephone} onChange={handleChange} />
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <input type="date" name="hiredDate" value={formData.hiredDate} onChange={handleChange} />
          <button type="submit">Add Employee</button>
        </form>

        {/* Employee Table */}
        <div className='employee-table-container'>
          <h2 sty>Employee List</h2>
          <table className='employee-table'>
            <thead>
              <tr>
                <th>#</th>
                <th>Employee Number</th>
                <th>First Name</th>
                <th>Last Name</th>
                
                <th>Position</th>
                <th>Address</th>
                <th>Telephone</th>
                <th>Gender</th>
                <th>Hired Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  {editingId === emp.id ? (
                    <>
                      <td><input name="employeeNumber" value={editData.employeeNumber} onChange={handleEditChange} /></td>
                      <td><input name="firstName" value={editData.firstName} onChange={handleEditChange} /></td>
                      <td><input name="lastName" value={editData.lastName} onChange={handleEditChange} /></td>
                      <td><input name="position" value={editData.position} onChange={handleEditChange} /></td>
                      <td><input name="address" value={editData.address} onChange={handleEditChange} /></td>
                      <td><input name="telephone" value={editData.telephone} onChange={handleEditChange} /></td>
                      <td>
                        <select name="gender" value={editData.gender} onChange={handleEditChange}>
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </td>
                      <td><input type="date" name="hiredDate" value={editData.hiredDate} onChange={handleEditChange} /></td>
                      <td>
                        <button className='edit-btn' onClick={saveEdit}>Save</button>
                        <button className='delete-btn' onClick={cancelEdit}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{emp.employeeNumber}</td>
                      <td>{emp.firstName}</td>
                      <td>{emp.lastName}</td>
                      <td>{emp.position}</td>
                      <td>{emp.address}</td>
                      <td>{emp.telephone}</td>
                      <td>{emp.gender}</td>
                      <td>{emp.hiredDate}</td>
                      <td>
                        <button className='edit-btn' onClick={() => startEdit(emp)}>Edit</button>
                        <button className='delete-btn' onClick={() => handleDelete(emp.id)}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Employee