import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const STRAVA_API_URL = "https://www.strava.com/api/v3";

export class StravaService {
    private static clientId = process.env.STRAVA_CLIENT_ID;
    private static clientSecret = process.env.STRAVA_CLIENT_SECRET;

    static getAuthUrl(redirectUri: string) {
        return `https://www.strava.com/oauth/authorize?client_id=${this.clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=activity:read_all`;
    }

    static async exchangeToken(code: string) {
        const response = await axios.post("https://www.strava.com/oauth/token", {
            client_id: this.clientId,
            client_secret: this.clientSecret,
            code,
            grant_type: "authorization_code",
        });
        return response.data;
    }

    static async refreshToken(refreshToken: string) {
        const response = await axios.post("https://www.strava.com/oauth/token", {
            client_id: this.clientId,
            client_secret: this.clientSecret,
            refresh_token: refreshToken,
            grant_type: "refresh_token",
        });
        return response.data;
    }

    static async getActivities(accessToken: string, before?: number, after?: number) {
        const params: any = { per_page: 200 };
        if (before) params.before = before;
        if (after) params.after = after;

        const response = await axios.get(`${STRAVA_API_URL}/athlete/activities`, {
            headers: { Authorization: `Bearer ${accessToken}` },
            params,
        });
        return response.data;
    }
}
