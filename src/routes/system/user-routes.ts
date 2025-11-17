import express from "express";
import { UserController } from "../../controllers";

const router = express.Router();

// Public Routes
router.post('/', UserController.createUser)

export default router