import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { ActivityController } from "../controllers/ActivityController";
import { GoalController } from "../controllers/GoalController";

const router = Router();

// Auth routes
router.get("/auth/login", AuthController.login);
router.get("/auth/callback", AuthController.callback);

// Activity routes
router.get("/activities", ActivityController.getActivities);
router.get("/activities/summary", ActivityController.getSummary);

// Goal Routes
router.post("/goals", GoalController.createGoal);
router.get("/goals", GoalController.getGoals);
router.get("/goals/:id/status", GoalController.getGoalStatus);
router.delete("/goals/:id", GoalController.deleteGoal);

export default router;
