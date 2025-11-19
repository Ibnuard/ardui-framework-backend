import express from "express";

// routes source
import userRoutes from "./system/user-routes";
import sessionRoutes from "./system/session-routes";

const router = express.Router();

// routes path
router.use("/users", userRoutes);
router.use("/auth", sessionRoutes);

export default router;
