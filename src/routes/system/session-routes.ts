import express from "express";
import { SessionController } from "../../controllers";

const router = express.Router();

// Public Routes
router.post("/login", SessionController.login);

export default router;
