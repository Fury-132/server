import express from 'express';
import {getAll} from "../controllers/wild.js";

const router = express.Router();

router.route('/')
	.get(getAll);

export { router };