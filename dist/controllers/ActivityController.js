"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityController = void 0;
const data_source_1 = require("../data-source");
const Activity_1 = require("../entities/Activity");
const typeorm_1 = require("typeorm");
class ActivityController {
    static getActivities(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { startDate, endDate } = req.query;
                let where = {};
                if (startDate && endDate) {
                    where.startDate = (0, typeorm_1.Between)(new Date(startDate), new Date(endDate));
                }
                else if (startDate) {
                    where.startDate = (0, typeorm_1.MoreThanOrEqual)(new Date(startDate));
                }
                else if (endDate) {
                    where.startDate = (0, typeorm_1.LessThanOrEqual)(new Date(endDate));
                }
                const activities = yield this.activityRepository.find({
                    where,
                    order: { startDate: "DESC" },
                });
                res.json(activities);
            }
            catch (error) {
                res.status(500).json({ message: "Error fetching activities", error });
            }
        });
    }
    static getSummary(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { startDate, endDate } = req.query;
                let where = {};
                if (startDate && endDate) {
                    where.startDate = (0, typeorm_1.Between)(new Date(startDate), new Date(endDate));
                }
                const activities = yield this.activityRepository.find({ where });
                const totalDistance = activities.reduce((acc, curr) => acc + curr.distance, 0);
                const totalCount = activities.length;
                const totalMovingTime = activities.reduce((acc, curr) => acc + curr.movingTime, 0);
                res.json({
                    totalDistance: totalDistance / 1000, // in km
                    totalCount,
                    averagePace: totalCount > 0 ? (totalMovingTime / (totalDistance / 1000)) : 0, // seconds per km
                });
            }
            catch (error) {
                res.status(500).json({ message: "Error calculating summary", error });
            }
        });
    }
}
exports.ActivityController = ActivityController;
ActivityController.activityRepository = data_source_1.AppDataSource.getRepository(Activity_1.Activity);
//# sourceMappingURL=ActivityController.js.map