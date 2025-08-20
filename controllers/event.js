import {pool} from "../db/db.js";
import {getAll} from "./wild.js";

// get events by username
export const getEvents = async (req, res) => {
	const { name } = req.query;
	console.log("name = " + name);
	if (name !== null) {
		const query = `SELECT uuid, is_going FROM events
                    	INNER JOIN user_event ON events.id = user_event.event_id
                		WHERE user_id = (SELECT id FROM users WHERE name = ?);`;
		try {
			const [result] = await pool.execute(query, [name]);
			res.status(200).json(result);
		} catch (error) {
			console.error(error);
			res.status(500).json({
				status: "error",
				message: "Internal server error - controllers/event.js - getEvents",
			});
		}
	} else {
		await getAll(req, res);
	}
}

export const postEvent = async (req, res) => {
	const { id } = req.query;
	try {
		// check if the user already exists, otherwise add the user
		// if they do, check if email is given and update it
		try {
			let query = `SELECT COUNT(*) AS c
                         FROM users
                         WHERE name = ?;`
			let [rows] = await pool.execute(query, [req.body.name]);
			if (rows[0].c === 0) {
				try {
					query = `INSERT INTO users (name, email)
                             VALUES (?, ?);`;
					await pool.execute(query, [req.body.name, req.body.email]);
				} catch (error) {
					console.error(error);
					res.status(500).json({
						status: "error",
						message: "Internal server error - controllers/event.js - postEvent - users - insert",
					});
				}
			} else {
				try {
					// check if email is given and the email is different from the one in the database
					if (req.body.email) {
						query = `UPDATE users
								SET email = ?
								WHERE name = ?;`
						await pool.execute(query, [req.body.email, req.body.name]);
					}
				} catch (error) {
					console.error(error);
					res.status(500).json({
						status: "error",
						message: "Internal server error - controllers/event.js - postEvent - users - update",
					});
				}
			}
		} catch (error) {
			console.error(error);
			res.status(500).json({
				status: "error",
				message: "Internal server error - controllers/event.js - postEvent - users",
			});
		}
		// check if the event already exists, otherwise add the event
		try {
			let query = `SELECT COUNT(*) AS c
                         FROM events
                         WHERE uuid = ?;`;
			let [rows] = await pool.execute(query, [id]);
			if (rows[0].c === 0) {
				try {
					query = `INSERT INTO events (uuid)
                             VALUES (?);`;
					await pool.execute(query, [id]);
				} catch (error) {
					console.error(error);
					res.status(500).json({
						status: "error",
						message: "Internal server error - controllers/event.js - postEvent - events - insert"
					});
				}
			}
		} catch (error) {
			console.error(error);
			res.status(500).json({
				status: "error",
				message: "Internal server error - controllers/event.js - postEvent - events",
			});
		}
		// See if the two tables are already connected and otherwise connect them
		// if they are, update them
		try {
			let query = `SELECT COUNT(*) AS c
                         FROM user_event
                         WHERE user_id = (SELECT id FROM users WHERE name = ?)
                           AND event_id = (SELECT id FROM events WHERE uuid = ?);`
			let [rows] = await pool.execute(query, [req.body.name, id]);
			if (rows[0].c === 0) {
				console.log("not connected");
				try {
					query = `INSERT INTO user_event (user_id, event_id, is_going)
                             VALUES ((SELECT id FROM users WHERE name = ?),
                                     (SELECT id FROM events WHERE uuid = ?),
                                     ?)`
					
					await pool.execute(query, [req.body.name, id, req.body.is_going ? 1 : 0]);
				} catch (error) {
					console.error(error);
					res.status(500).json({
						status: "error",
						message: "Internal server error - controllers/event.js - postEvent - user_event - insert",
					});
				}
			} else {
				console.log("connected");
				try {
					let is_going = true;
					if (!req.body.is_going) {
						is_going = false;
					}
					query = `UPDATE user_event
                             SET is_going = ?
                             WHERE user_id = (SELECT id FROM users WHERE name = ?)
                               AND event_id = (SELECT id FROM events WHERE uuid = ?);`
					await pool.execute(query, [is_going, req.body.name, id]);
					console.log(`updated - ${req.body.name} - ${id} - ${is_going}`);
					res.status(200).json({
						status: "success",
						message: "Event connection updated successfully",
					});
				} catch (error) {
					console.error(error);
					res.status(500).json({
						status: "error",
						message: "Internal server error - controllers/event.js - postEvent - user_event - update",
					});
				}
			}
		} catch (error) {
			console.error(error);
			res.status(500).json({
				status: "error",
				message: "Internal server error - controllers/event.js - postEvent - user_event",
			});
		}
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "error",
			message: "Internal server error - controllers/event.js - postEvent",
		});
	}
};