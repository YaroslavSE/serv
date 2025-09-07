const Router = require('express');
const router = new Router();
const employeesController = require('../controllers/employees.controller');

router.get('/', employeesController.getAllEmployees);
router.get('/task-load', employeesController.getEmployeesTaskLoad);
router.post('/create', employeesController.createEmployee);

module.exports = router;