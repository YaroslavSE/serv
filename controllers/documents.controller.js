const db = require('../db');
class DocumentsController {
    async getAllDocuments(req, res) {
        const documents = await db.query('SELECT * FROM Documents');
        res.json(documents.rows);
    }
}
module.exports = new DocumentsController();
