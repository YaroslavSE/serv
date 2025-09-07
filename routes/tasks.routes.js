const Router = require("express");
const router = new Router();
const taskController = require("../controllers/tasks.controller");

router.get("/", taskController.getAllTasks);
router.get("/department/:departmentId", taskController.getTaskByDepartment);
router.get("/priority/:priority", taskController.getTaskByPriority);
router.get("/status/:status", taskController.getTaskByStatus);
router.get("/nearest", taskController.getNearestTask);
router.get("/unassigned", taskController.getUnassignedTasks);

module.exports = router;