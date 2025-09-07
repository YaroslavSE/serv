const express = require('express');
const router = express.Router();

const employeesRoutes = require('./employees.routes');
const documentsRoutes = require('./documents.routes');
const departmentsRoutes = require('./departments.routes');
const tasksRoutes = require('./tasks.routes');
const meetingsRoutes = require('./meetings.routes');

router.use('/employees', employeesRoutes);
router.use('/documents', documentsRoutes);
router.use('/departments', departmentsRoutes);
router.use('/tasks', tasksRoutes);
router.use('/meetings', meetingsRoutes);


module.exports = router;