const db = require('../db'); 
class DepartmentsController {
    async getAllDepartments(req, res) {
        const departments = await db.query('SELECT * FROM Departments');
        res.json(departments.rows);
    }

    async getEmployeeCountByDepartment(req, res) {
        const departments = await db.query(`
            SELECT 
                d.department_id, 
                d.name, 
                COUNT(e.employee_id) AS employee_count
            FROM 
                Departments d
            LEFT JOIN 
                Employees e ON d.department_id = e.department_id
            GROUP BY 
                d.department_id, d.name
            ORDER BY 
                d.department_id;
        `);
        res.json(departments.rows);
    }

    async getUncompletedTaskCountByDepartment(req, res) {
        const departments = await db.query(`
            SELECT 
                d.department_id,
                d.name AS department_name,
            COUNT(t.task_id) AS uncompleted_task_count
            FROM 
                Departments d
            LEFT JOIN 
                Employees e ON d.department_id = e.department_id
            LEFT JOIN 
                Tasks t ON e.employee_id = t.assigned_id AND t.status != 'DONE'
            GROUP BY 
                d.department_id, d.name
            ORDER BY 
                uncompleted_task_count DESC;
            `)
        res.json(departments.rows);
    }

    async getOverloadedDepartments(req, res) {
        const departments = await db.query(`
            SELECT 
                d.department_id, 
                d.name AS department_name, 
                COUNT(t.task_id) AS task_count
            FROM 
                Departments d
            LEFT JOIN 
                Employees e ON d.department_id = e.department_id
            LEFT JOIN 
                Tasks t ON e.employee_id = t.assigned_id
            GROUP BY 
                d.department_id, d.name
            HAVING 
                COUNT(t.task_id) > 2
            ORDER BY 
                task_count DESC;
        `);
        res.json(departments.rows);
    }
}

module.exports = new DepartmentsController();