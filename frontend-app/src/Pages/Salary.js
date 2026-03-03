import React, { useState, useEffect } from 'react'
import './Salary.css'

function Salary() {
  const [salaries, setSalaries] = useState([])
  const [formData, setFormData] = useState({
    GrossSalary: '',
    TotalDeduction: '',
    NetSalary: '',
    month: ''
  })

  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})

  useEffect(() => {
    fetchSalaries()
  }, [])

  const fetchSalaries = async () => {
    try {
      const res = await fetch('http://localhost:5000/get-salaries')
      const data = await res.json()
      setSalaries(data)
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
      await fetch('http://localhost:5000/create-salary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      setFormData({
        GrossSalary: '',
        TotalDeduction: '',
        NetSalary: '',
        month: ''
      })

      fetchSalaries()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/delete-salary/${id}`, {
        method: 'DELETE'
      })
      fetchSalaries()
    } catch (err) {
      console.error(err)
    }
  }

  const startEdit = (salary) => {
    setEditingId(salary.id)
    setEditData({ ...salary })
  }

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const saveEdit = async () => {
    try {
      await fetch(`http://localhost:5000/update-salary/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData)
      })
      setEditingId(null)
      fetchSalaries()
    } catch (err) {
      console.error(err)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  return (
    <div className="salary-page">
      <div className="salary-wrapper">

        {/* Form */}
        <form className="salary-form" onSubmit={handleSubmit}>
          <h2>Add Salary</h2>

          <input
            type="number"
            name="GrossSalary"
            placeholder="Gross Salary"
            value={formData.GrossSalary}
            onChange={handleChange}
          />

          <input
            type="number"
            name="TotalDeduction"
            placeholder="Total Deduction"
            value={formData.TotalDeduction}
            onChange={handleChange}
          />

          <input
            type="number"
            name="NetSalary"
            placeholder="Net Salary"
            value={formData.NetSalary}
            onChange={handleChange}
          />

          <input
            type="text"
            name="month"
            placeholder="Month (e.g. January)"
            value={formData.month}
            onChange={handleChange}
          />

          <button type="submit">Add Salary</button>
        </form>

        {/* Table */}
        <div className="salary-table-container">
          <h2>Salary List</h2>

          <table className="salary-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Gross Salary</th>
                <th>Total Deduction</th>
                <th>Net Salary</th>
                <th>Month</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {salaries.map((salary, index) => (
                <tr key={salary.id}>
                  <td>{index + 1}</td>

                  {editingId === salary.id ? (
                    <>
                      <td>
                        <input
                          name="GrossSalary"
                          value={editData.GrossSalary}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          name="TotalDeduction"
                          value={editData.TotalDeduction}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          name="NetSalary"
                          value={editData.NetSalary}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <input
                          name="month"
                          value={editData.month}
                          onChange={handleEditChange}
                        />
                      </td>
                      <td>
                        <button className="edit-btn" onClick={saveEdit}>
                          Save
                        </button>
                        <button className="delete-btn" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{salary.GrossSalary}</td>
                      <td>{salary.TotalDeduction}</td>
                      <td>{salary.NetSalary}</td>
                      <td>{salary.month}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => startEdit(salary)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(salary.id)}
                        >
                          Delete
                        </button>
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

export default Salary