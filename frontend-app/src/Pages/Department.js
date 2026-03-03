import React, { useState, useEffect } from 'react'
import './Department.css'

function Department() {
  const [departments, setDepartments] = useState([])
  const [formData, setFormData] = useState({
    DepartementCode: '',
    DepartementName: '',
    GrossSalary: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  useEffect(() => {
    fetchDepartments()
  }, [])

  const fetchDepartments = async () => {
    try {
      const res = await fetch('http://localhost:5000/get-departments')
      const data = await res.json()
      setDepartments(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch('http://localhost:5000/create-department', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      setFormData({ departementCode: '', departementName: '', grossSalary: '' })
      fetchDepartments()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/delete-department/${id}`, { method: 'DELETE' })
      fetchDepartments()
    } catch (err) {
      console.error(err)
    }
  }

  const startEdit = (dept) => {
    setEditingId(dept.id)
    setEditData({ ...dept })
  }

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const saveEdit = async () => {
    try {
      await fetch(`http://localhost:5000/update-department/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData)
      })
      setEditingId(null)
      fetchDepartments()
    } catch (err) {
      console.error(err)
    }
  }

  const cancelEdit = () => setEditingId(null)

  return (
    <div className='department-page'>
      <div className='department-wrapper'>
        {/* Department Form */}
        <form className='department-form' onSubmit={handleSubmit}>
          <h2>Add Department</h2>
          <input type="text" placeholder="Department Code" name="DepartementCode" value={formData.DepartementCode} onChange={handleChange}  required/>
          <input type="text" placeholder="Department Name" name="DepartementName" value={formData.DepartementName} onChange={handleChange} required/>
          <input type="number" placeholder="Gross Salary" name="GrossSalary" value={formData.GrossSalary} onChange={handleChange} required/>
          <button type="submit" >Add Department</button>
        </form>

        {/* Department Table */}
        <div className='department-table-container'>
          <h2>Department List</h2>
          <table className='department-table'>
            <thead>
              <tr>
                <th>#</th>
                <th>Department Code</th>
                <th>Department Name</th>
                <th>Gross Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept, index) => (
                <tr key={dept.id}>
                  <td>{index + 1}</td>
                  {editingId === dept.id ? (
                    <>
                      <td><input name="DepartementCode" value={editData.DepartementCode} onChange={handleEditChange} /></td>
                      <td><input name="DepartementName" value={editData.DepartementName} onChange={handleEditChange} /></td>
                      <td><input type="number" name="GrossSalary" value={editData.GrossSalary} onChange={handleEditChange} /></td>
                      <td>
                        <button className='edit-btn' onClick={saveEdit}>Save</button>
                        <button className='delete-btn' onClick={cancelEdit}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{dept.DepartementCode}</td>
                      <td>{dept.DepartementName}</td>
                      <td>{dept.GrossSalary}</td>
                      <td>
                        <button className='edit-btn' onClick={() => startEdit(dept)}>Edit</button>
                        <button className='delete-btn' onClick={() => handleDelete(dept.id)}>Delete</button>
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

export default Department