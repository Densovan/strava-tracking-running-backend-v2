import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Activity } from "../entities/Activity";
import { Between, LessThanOrEqual, MoreThanOrEqual } from "typeorm";

export class ActivityController {
    private static getRepository() {
        return AppDataSource.getRepository(Activity);
    }

    static async getActivities(req: Request, res: Response) {
        try {
            const { startDate, endDate, page = 1, limit = 10 } = req.query;
            const p = parseInt(page as string);
            const l = parseInt(limit as string);
            const skip = (p - 1) * l;

            let where: any = {};

            if (startDate && endDate) {
                where.startDate = Between(new Date(startDate as string), new Date(endDate as string));
            } else if (startDate) {
                where.startDate = MoreThanOrEqual(new Date(startDate as string));
            } else if (endDate) {
                where.startDate = LessThanOrEqual(new Date(endDate as string));
            }

            const [activities, total] = await ActivityController.getRepository().findAndCount({
                where,
                order: { startDate: "DESC" },
                skip,
                take: l,
            });

            res.json({
                data: activities,
                total,
                page: p,
                limit: l,
                totalPages: Math.ceil(total / l),
            });
        } catch (error) {
            console.error("Error in getActivities:", error);
            res.status(500).json({ message: "Error fetching activities", error });
        }
    }

    static async getSummary(req: Request, res: Response) {
        try {
            const { startDate, endDate } = req.query;
            let where: any = {};

            if (startDate && endDate) {
                where.startDate = Between(new Date(startDate as string), new Date(endDate as string));
            }

            const activities = await ActivityController.getRepository().find({ where });

            const totalDistance = activities.reduce((acc: number, curr: any) => acc + curr.distance, 0);
            const totalCount = activities.length;
            const totalMovingTime = activities.reduce((acc: number, curr: any) => acc + curr.movingTime, 0);

            res.json({
                totalDistance: totalDistance / 1000, // in km
                totalCount,
                averagePace: totalCount > 0 ? (totalMovingTime / (totalDistance / 1000)) : 0, // seconds per km
            });
        } catch (error) {
            console.error("Error in getSummary:", error);
            res.status(500).json({ message: "Error calculating summary", error });
        }
    }
}
