import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { ActivityController } from "../controllers/ActivityController";

const router = Router();

// Auth routes
router.get("/auth/login", AuthController.login);
router.get("/auth/callback", AuthController.callback);

// Activity routes
router.get("/activities", ActivityController.getActivities);
router.get("/activities/summary", ActivityController.getSummary);

export default router;
