import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Goal } from "../entities/Goal";
import { Activity } from "../entities/Activity";
import { Between } from "typeorm";

export class GoalController {
    private static getGoalRepository() {
        return AppDataSource.getRepository(Goal);
    }

    private static getActivityRepository() {
        return AppDataSource.getRepository(Activity);
    }

    static async createGoal(req: Request, res: Response) {
        try {
            const { name, targetDistance, startDate, endDate } = req.body;
            const goal = GoalController.getGoalRepository().create({
                name,
                targetDistance,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
            });
            await GoalController.getGoalRepository().save(goal);
            res.status(201).json(goal);
        } catch (error) {
            console.error("Error creating goal:", error);
            res.status(500).json({ message: "Error creating goal", error });
        }
    }

    static async getGoals(req: Request, res: Response) {
        try {
            const goals = await GoalController.getGoalRepository().find({
                order: { startDate: "DESC" },
            });
            res.json(goals);
        } catch (error) {
            console.error("Error fetching goals:", error);
            res.status(500).json({ message: "Error fetching goals", error });
        }
    }

    static async getGoalStatus(req: Request, res: Response) {
        try {
            const id = req.params.id;
            if (!id) return res.status(400).json({ message: "ID is required" });
            const goal = await GoalController.getGoalRepository().findOneBy({ id: parseInt(id as string) });
            
            if (!goal) {
                return res.status(404).json({ message: "Goal not found" });
            }

            // Calculate total distance for this goal's period
            const activities = await GoalController.getActivityRepository().find({
                where: {
                    startDate: Between(goal.startDate, goal.endDate),
                },
            });

            const currentDistance = activities.reduce((acc, curr) => acc + curr.distance, 0);
            const remainingDistance = Math.max(0, goal.targetDistance - currentDistance);

            res.json({
                goal,
                currentDistance: currentDistance / 1000, // in km
                targetDistance: goal.targetDistance / 1000, // in km
                remainingDistance: remainingDistance / 1000, // in km
                progressPercentage: (currentDistance / goal.targetDistance) * 100,
            });
        } catch (error) {
            console.error("Error fetching goal status:", error);
            res.status(500).json({ message: "Error fetching goal status", error });
        }
    }

    static async deleteGoal(req: Request, res: Response) {
        try {
            const id = req.params.id;
            if (!id) return res.status(400).json({ message: "ID is required" });
            await GoalController.getGoalRepository().delete(id);
            res.status(204).send();
        } catch (error) {
            console.error("Error deleting goal:", error);
            res.status(500).json({ message: "Error deleting goal", error });
        }
    }
}
