// Validator for event data
export const eventValidator = (req, res, next) => {
	// Get the event data from the request body
	const body = req.body;
	
	// Initialize the correct flag
	let correct;
	
	// Validate the event data
	correct = body.name.length > 0;
	correct = correct && (body.is_going === "yes" || body.is_going === "no");
	correct = correct && body.captcha === "captcha246";
	
	// If the event data is valid, proceed to the next middleware or route handler
	// Otherwise, send an error response
	if (correct) {
		next();
	} else {
		res.status(400).json({
			status: "error",
			message: "Invalid event data - middleware/eventValidator.js",
		});
	}
};