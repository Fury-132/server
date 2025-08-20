import express from "express";
import {
	getEvents,
	postEvent
} from "../controllers/event.js";
import { eventValidator } from "../middleware/eventValidator.js";

// The router for all events
const eventRouter = express.Router();

// Define routes for events
eventRouter.route("/")
	.post(eventValidator, postEvent)
	.get(getEvents);

eventRouter.route("/:id")
	.get(getEvents)

// Export the router
export { eventRouter };