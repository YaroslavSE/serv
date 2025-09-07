const Router = require("express");
const router = new Router();
const meetingsController = require("../controllers/meetings.controller");

router.get("/", meetingsController.getAllMeetings);
router.get("/recent-participants", meetingsController.getRecentParticipants);

module.exports = router;