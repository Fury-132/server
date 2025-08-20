import { pool } from "../db/db.js";

// get all users
export const getAllUsers = async(req, res)=> {
	const query = `SELECT name, email FROM users;`;
	try {
		const [result] = await pool.execute(query);
		res.status(200).json(result);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "error",
			message: "Internal server error - controllers/users.js - getAllUsers",
		});
	}
}

// get a user by id
export const getUser = async(req, res)=> {
	const query = `SELECT name, email FROM users WHERE id = ${req.params.id};`;
	try {
		const [result] = await pool.execute(query);
		res.status(200).json(result);
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "error",
			message: "Internal server error - controllers/users.js - getUser",
		});
	}
}