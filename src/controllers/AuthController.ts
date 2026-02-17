import { Request, Response } from "express";
import { SyncService } from "../services/SyncService";
import { StravaService } from "../services/StravaService";
import { AppDataSource } from "../data-source";
import { Activity } from "../entities/Activity";

export class AuthController {
    static async login(req: Request, res: Response) {
        const redirectUri = process.env.STRAVA_REDIRECT_URI || `${req.protocol}://${req.get("host")}/api/auth/callback`;
        console.log("OAuth Redirect URI being sent to Strava:", redirectUri);
        const authUrl = StravaService.getAuthUrl(redirectUri);
        res.redirect(authUrl);
    }

    static async callback(req: Request, res: Response) {
        try {
            const { code } = req.query;
            if (!code) return res.status(400).send("No code provided");

            const tokenData = await StravaService.exchangeToken(code as string);
            const accessToken = tokenData.access_token;
            console.log("Token exchange successful");

            // Sync activities after login in background
            console.log("Initiating background sync...");
            SyncService.syncActivities(accessToken).catch(err => console.error("Sync error:", err));

            // Redirect back to frontend
            console.log("Redirecting to frontend...");
            const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173/";
            res.redirect(frontendUrl);
        } catch (error) {
            res.status(500).json({ message: "Auth callback error", error });
        }
    }
}
