import * as mysql from "mysql2/promise";

// Create a MySQL pool
export const pool = mysql.createPool({
	host: "localhost",
	user: "events",
	password: "Liesbeth19!",
	database: "ep3",
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0
});

// Test the connection
export const testConnection = async callback => {
	try {
		await pool.getConnection(callback);
		console.log("✅ Database connected successfully");
		return true;
	} catch (error) {
		console.error("❌ Database connection failed:", error.message);
		return false;
	}
};