const Router = require("express");
const router = new Router();
const departmentController = require("../controllers/departments.controller");

router.get("/", departmentController.getAllDepartments);
router.get("/employee-count", departmentController.getEmployeeCountByDepartment);
router.get("/uncompleted-tasks", departmentController.getUncompletedTaskCountByDepartment);
router.get("/overloaded", departmentController.getOverloadedDepartments);

module.exports = router;
