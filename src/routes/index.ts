import express from "express";

// routes source
import userRoutes from './system/user-routes'

const router = express.Router();

// routes path
router.use("/users", userRoutes);

export default router;
