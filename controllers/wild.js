import {pool} from "../db/db.js";

// get everything
export const getAll = async (req, res) => {
	const query = `SELECT users.name, users.email, user_event.is_going, events.uuid FROM users INNER JOIN user_event ON users.id = user_event.user_id INNER JOIN events ON user_event.event_id = events.id;`
	try {
		const [result] = await pool.execute(query);
		res.status(200).json(result);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "error",
			message: "Internal server error - controllers/wild.js - getAll",
		});
	}
}
