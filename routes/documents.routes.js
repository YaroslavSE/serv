const Router = require("express");
const router = new Router();
const documentsController = require("../controllers/documents.controller");

router.get("/", documentsController.getAllDocuments);

module.exports = router;