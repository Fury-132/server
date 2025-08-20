import { app } from "./app.js";
import { testConnection } from "./db/db.js";

// Define the port on which the server will listen to
const PORT = process.env.PORT || 3000;
const API_LINK = "/api/v1";

// Function to start the server
const startServer = async () => {
	// Test database connection
	const dbConnected = await testConnection();
	
	// If not connected with database exit
	if (!dbConnected) {
		console.error("Failed to connect to database. Exiting...");
		process.exit(1);
	}
	
	// Start the server on the specified port
	app.listen(PORT, () => {
		console.log(`🚀 Server running on port ${PORT}`);
		console.log(`http://localhost:${PORT}${API_LINK}`);
	});
};


// Start the server
startServer().then(_ => {});