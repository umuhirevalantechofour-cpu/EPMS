
const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db');
const port = 5000;

app.use(cors());
app.use(express.json());






app.post('/create-employees', (req, res) => {
    const { employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate } = req.body;
    const sql = 'INSERT INTO employees (employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate], (err, result) => {
        if (err) {
            console.error('Error creating employee:', err);
            res.status(500).json({ error: 'Failed to create employee' });
        } else {
            res.status(201).json({ message: 'Employee created successfully', employeeId: result.insertId });
        }
    });
});

app.get('/get-employees', (req, res) => {
    const sql = 'SELECT * FROM employees';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching employees:', err);    
            res.status(500).json({ error: 'Failed to fetch employees' });
        } else {
            res.json(results);
        }
    });
});

app.delete('/delete-employee/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM employees WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting employee:', err);
            res.status(500).json({ error: 'Failed to delete employee' });
        } else {
            res.json({ message: 'Employee deleted successfully' });
        }
    });
});

app.put('/update-employee/:id', (req, res) => {
    const { id } = req.params;
    const { employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate } = req.body;
    const sql = 'UPDATE employees SET employeeNumber = ?, firstName = ?, lastName = ?, position = ?, address = ?, telephone = ?, gender = ?, hiredDate = ? WHERE id = ?';
    db.query(sql, [employeeNumber, firstName, lastName, position, address, telephone, gender, hiredDate, id], (err, result) => {
        if (err) {
            console.error('Error updating employee:', err);
            res.status(500).json({ error: 'Failed to update employee' });
        } else {
            res.json({ message: 'Employee updated successfully' });
        }
    });
});


app.post('/create-department', (req, res) => {
    const { DepartementCode, DepartementName, GrossSalary } = req.body;
    const sql = 'INSERT INTO department (DepartementCode, DepartementName, GrossSalary) VALUES (?, ?, ?)';  
    db.query(sql, [DepartementCode, DepartementName, GrossSalary], (err, result) => {
        if (err) {
            console.error('Error creating department:', err);
            res.status(500).json({ error: 'Failed to create department' });
        } else {
            res.status(201).json({ message: 'Department created successfully', departmentId: result.insertId });
        }
    });
});

app.get('/get-departments', (req, res) => {
    const sql = 'SELECT * FROM department';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching departments:', err);    
            res.status(500).json({ error: 'Failed to fetch departments' });
        } else {
            res.json(results);
        }
    });
});

app.delete('/delete-department/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM department WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting department:', err);
            res.status(500).json({ error: 'Failed to delete department' });
        } else {
            res.json({ message: 'Department deleted successfully' });
        }
    });
});

app.put('/update-department/:id', (req, res) => {
    const { id } = req.params;
    const { DepartementCode, DepartementName, GrossSalary } = req.body;
    const sql = 'UPDATE department SET DepartementCode = ?, DepartementName = ?, GrossSalary = ? WHERE id = ?';
    db.query(sql, [DepartementCode, DepartementName, GrossSalary, id], (err, result) => {
        if (err) {
            console.error('Error updating department:', err);
            res.status(500).json({ error: 'Failed to update department' });
        } else {
            res.json({ message: 'Department updated successfully' });
        }
    });
});




app.get('/get-salaries', (req, res) => {
  const sql = 'SELECT * FROM salary ORDER BY id DESC'

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: 'Error fetching salaries' })
    }
    res.status(200).json(result)
  })
})

/**
 * CREATE SALARY
 */
app.post('/create-salary', (req, res) => {
  const { GrossSalary, TotalDeduction, NetSalary, month } = req.body

  if (!GrossSalary || !TotalDeduction || !month) {
    return res.status(400).json({ message: 'All fields are required' })
  }

  const calculatedNet = GrossSalary - TotalDeduction

  const sql = `
    INSERT INTO salary (GrossSalary, TotalDeduction, NetSalary, month)
    VALUES (?, ?, ?, ?)
  `

  db.query(
    sql,
    [GrossSalary, TotalDeduction, calculatedNet, month],
    (err, result) => {
      if (err) {
        console.error(err)
        return res.status(500).json({ message: 'Error creating salary' })
      }
      res.status(201).json({ message: 'Salary created successfully' })
    }
  )
})

/**
 * UPDATE SALARY
 */
app.put('/update-salary/:id', (req, res) => {
  const { id } = req.params
  const { GrossSalary, TotalDeduction, month } = req.body

  const calculatedNet = GrossSalary - TotalDeduction

  const sql = `
    UPDATE salary
    SET GrossSalary = ?, TotalDeduction = ?, NetSalary = ?, month = ?
    WHERE id = ?
  `

  db.query(
    sql,
    [GrossSalary, TotalDeduction, calculatedNet, month, id],
    (err, result) => {
      if (err) {
        console.error(err)
        return res.status(500).json({ message: 'Error updating salary' })
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Salary not found' })
      }

      res.status(200).json({ message: 'Salary updated successfully' })
    }
  )
})


/**
 * DELETE SALARY (Professional Version)
 */
app.delete('/delete-salary/:id', (req, res) => {
  const { id } = req.params

  // Validate ID
  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid Salary ID'
    })
  }

  // Check if salary exists first
  const checkSql = 'SELECT * FROM salary WHERE id = ?'

  db.query(checkSql, [id], (checkErr, checkResult) => {
    if (checkErr) {
      console.error(checkErr)
      return res.status(500).json({
        success: false,
        message: 'Database error while checking salary'
      })
    }

    if (checkResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Salary not found'
      })
    }

    // If exists → delete
    const deleteSql = 'DELETE FROM salary WHERE id = ?'

    db.query(deleteSql, [id], (deleteErr, deleteResult) => {
      if (deleteErr) {
        console.error(deleteErr)
        return res.status(500).json({
          success: false,
          message: 'Error deleting salary'
        })
      }

      return res.status(200).json({
        success: true,
        message: 'Salary deleted successfully'
      })
    })
  })
})



app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});