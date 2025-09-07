const db = require('../db');
class MeetingsController{
    async getAllMeetings(req, res) {
        const meetings = await db.query('SELECT * FROM Meetings');
        res.json(meetings.rows);
    }

    async getRecentParticipants(req, res) {
        const recentParticipants = await db.query(`
            SELECT 
                m.meeting_id,
                m.title,
                m.description,
                m.start_time,
                m.end_time,
                m.location,
                e.employee_id AS organizer_id,
                e.first_name || ' ' || e.last_name AS organizer_name
            FROM 
                Meetings m
            JOIN 
                Employees e ON m.organizer_id = e.employee_id
            WHERE 
                m.start_time > CURRENT_TIMESTAMP
            ORDER BY 
                m.start_time ASC
            LIMIT 1;
            `);
        res.json(recentParticipants.rows);
    }
    
}
module.exports = new MeetingsController();