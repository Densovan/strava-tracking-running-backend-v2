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
exports.SyncService = void 0;
const data_source_1 = require("../data-source");
const Activity_1 = require("../entities/Activity");
const StravaService_1 = require("./StravaService");
class SyncService {
    static syncActivities(accessToken) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Starting activity sync...");
            let page = 1;
            let syncedCount = 0;
            while (true) {
                const activities = yield StravaService_1.StravaService.getActivities(accessToken);
                if (!activities || activities.length === 0)
                    break;
                for (const act of activities) {
                    if (act.type === "Run") {
                        const existing = yield this.activityRepository.findOne({ where: { stravaId: act.id.toString() } });
                        if (!existing) {
                            const newActivity = this.activityRepository.create({
                                stravaId: act.id.toString(),
                                name: act.name,
                                distance: act.distance,
                                movingTime: act.moving_time,
                                elapsedTime: act.elapsed_time,
                                type: act.type,
                                startDate: new Date(act.start_date),
                                averageSpeed: act.average_speed,
                                maxSpeed: act.max_speed,
                            });
                            yield this.activityRepository.save(newActivity);
                            syncedCount++;
                        }
                    }
                }
                // For now, let's just do one page for simplicity or add logic for more pages
                break;
            }
            console.log(`Sync complete. Synced ${syncedCount} new activities.`);
            return syncedCount;
        });
    }
}
exports.SyncService = SyncService;
SyncService.activityRepository = data_source_1.AppDataSource.getRepository(Activity_1.Activity);
//# sourceMappingURL=SyncService.js.map