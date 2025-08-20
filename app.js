import express from "express";
import morgan from "morgan";
import cors from "cors";
import { eventRouter } from "./routers/event.js";
import { userRouter } from "./routers/users.js";
import { router } from "./routers/wild.js";

// Initialize express
const app = express();

// Middleware
app.use(morgan('combined'));
app.use(cors({
	origin: [
		/.lukasderoo<.ikdoeict\.be$/,
		/^(https?:\/\/)?localhost(:\d+)?$/,
		/\*/
	],
	methods: 'GET, POST, OPTIONS',
	allowHeaders: 'Content-Type, Authorization',
}));
app.use(express.json());

// Routes
const API_LINK = "/api/v1";
app.use(API_LINK + "/events", eventRouter);
app.use(API_LINK + "/users", userRouter);
app.use(API_LINK, router);

// Export the app
export { app };