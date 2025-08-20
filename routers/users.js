import express from "express";
import {getAllUsers, getUser} from "../controllers/users.js";

const userRouter = express.Router();

userRouter.route("/")
	.get(getAllUsers);

userRouter.route("/:id")
	.get(getUser)

export { userRouter };