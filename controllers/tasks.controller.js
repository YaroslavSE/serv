const db = require('../db');
class TaskController{
    async getAllTasks(req, res) {
        const tasks = await db.query('SELECT * FROM Tasks ORDER BY task_id ASC;');
        res.json(tasks.rows);
    }

    async getTaskByDepartment(req, res) {
        const { departmentId } = req.params;
        const tasks = await db.query(`
            SELECT t.task_id, t.title, t.description, t.status, t.priority, e.first_name || ' ' || e.last_name AS assigned_to
            FROM Tasks t
            JOIN Employees e ON t.assigned_id = e.employee_id
            WHERE e.department_id = $1
        `, [departmentId]);
        res.json(tasks.rows);
    }

    async getTaskByPriority(req, res) {
        const { priority } = req.params;
        const tasks = await db.query(`
            SELECT t.task_id, t.title, t.description, t.status, e.first_name || ' ' || e.last_name AS assigned_to
            FROM Tasks t
            JOIN Employees e ON t.assigned_id = e.employee_id
            WHERE t.priority = $1
        `, [priority]);
        res.json(tasks.rows);
    }

    async getTaskByStatus(req, res) {
        const { status } = req.params;
        const tasks = await db.query(`
            SELECT t.task_id, t.title, t.description, t.priority, e.first_name || ' ' || e.last_name AS assigned_to
            FROM Tasks t
            JOIN Employees e ON t.assigned_id = e.employee_id
            WHERE t.status = $1
        `, [status]);
        res.json(tasks.rows);
    }

    async getNearestTask(req, res) {
        const nearestTask = await db.query(`
            SELECT t.task_id, t.title, t.description, t.status, t.priority, e.first_name || ' ' || e.last_name AS assigned_to
            FROM Tasks t
            JOIN Employees e ON t.assigned_id = e.employee_id
            WHERE t.due_date > CURRENT_TIMESTAMP
            ORDER BY t.due_date ASC
            LIMIT 1
        `);
        res.json(nearestTask.rows);
    }

    async getUnassignedTasks(req, res) {
        const unassignedTasks = await db.query(`
            SELECT t.task_id, t.title, t.description, t.status, t.priority
            FROM Tasks t
            WHERE t.assigned_id IS NULL
        `);
        res.json(unassignedTasks.rows);
    }
}
module.exports = new TaskController();