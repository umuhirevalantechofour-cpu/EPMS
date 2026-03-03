import React, { useEffect, useState } from 'react'
import './Report.css'

function Report() {
  const [salaries, setSalaries] = useState([])
  const [selected, setSelected] = useState([])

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

  const handleSelect = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(item => item !== id))
    } else {
      setSelected([...selected, id])
    }
  }

  const handleSelectAll = () => {
    if (selected.length === salaries.length) {
      setSelected([])
    } else {
      setSelected(salaries.map(s => s.id))
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className='department-page'>
      <div className="report-wrapper">

        <div className="report-header">
          <h2 className=''>Salary Report</h2>
          <button className="print-btn" onClick={handlePrint}>
            Print Selected
          </button>
        </div>

        <table className="report-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selected.length === salaries.length && salaries.length > 0}
                />
              </th>
              <th>#</th>
              <th>Gross Salary</th>
              <th>Total Deduction</th>
              <th>Net Salary</th>
              <th>Month</th>
            </tr>
          </thead>

          <tbody>
            {salaries.map((salary, index) => (
              <tr
                key={salary.id}
                className={selected.includes(salary.id) ? 'selected-row' : ''}
              >
                <td>
                  <input
                    type="checkbox"
                    checked={selected.includes(salary.id)}
                    onChange={() => handleSelect(salary.id)}
                  />
                </td>
                <td>{index + 1}</td>
                <td>{salary.GrossSalary}</td>
                <td>{salary.TotalDeduction}</td>
                <td>{salary.NetSalary}</td>
                <td>{salary.month}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}

export default Report