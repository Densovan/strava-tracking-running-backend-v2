import { AppDataSource } from "../data-source";
import { Activity } from "../entities/Activity";
import { StravaService } from "./StravaService";

export class SyncService {
    private static getRepository() {
        return AppDataSource.getRepository(Activity);
    }

    static async syncActivities(accessToken: string) {
        console.log("Starting activity sync...");
        let page = 1;
        let syncedCount = 0;

        while (true) {
            const activities = await StravaService.getActivities(accessToken);
            if (!activities || activities.length === 0) break;

            for (const act of activities) {
                if (act.type === "Run") {
                    const existing = await SyncService.getRepository().findOne({ where: { stravaId: act.id.toString() } });
                    if (!existing) {
                        const newActivity = SyncService.getRepository().create({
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
                        await SyncService.getRepository().save(newActivity);
                        syncedCount++;
                    }
                }
            }

            // For now, let's just do one page for simplicity or add logic for more pages
            break; 
        }

        console.log(`Sync complete. Synced ${syncedCount} new activities.`);
        return syncedCount;
    }
}
