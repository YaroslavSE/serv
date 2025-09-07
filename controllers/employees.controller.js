const db = require('../db');
class EmployeesController {
    async getAllEmployees(req, res) {
        const { departmentId, hireDateFrom, hireDateTo, status } = req.query;

        let query = 'SELECT * FROM Employees WHERE 1=1';
        if (departmentId) query += ` AND department_id = ${departmentId}`;
        if (hireDateFrom) query += ` AND hire_date >= '${hireDateFrom}'`;
        if (hireDateTo) query += ` AND hire_date <= '${hireDateTo}'`;
        if (status) query += ` AND status = '${status}'`;
        query += ' ORDER BY employee_id ASC;';

        const result = await db.query(query);
        res.json(result.rows);
        // const employees = await db.query('SELECT * FROM Employees ORDER BY employee_id ASC;');
        // res.json(employees.rows);
    }
    async getEmployeesTaskLoad(req, res) {
        const employees = await db.query(
            `SELECT
                e.employee_id,
                e.first_name,
                e.last_name,
                COUNT(t.task_id) AS task_count
            FROM
                Employees e
            LEFT JOIN
                Tasks t ON e.employee_id = t.assigned_id
            GROUP BY
                e.employee_id, e.first_name, e.last_name
            ORDER BY
                e.employee_id;`
        )
        res.json(employees.rows);
    }

    async createEmployee(req, res) {
        const { first_name, last_name, position, department_id, email, phone, hire_date, status } = req.body;

        const query = `
    INSERT INTO Employees 
    (first_name, last_name, position, department_id, email, phone, hire_date, status)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `;
        const values = [
            first_name,
            last_name,
            position,
            department_id,
            email,
            phone,
            hire_date,
            status
        ];

        const result = await db.query(query, values);
    }
}



module.exports = new EmployeesController();