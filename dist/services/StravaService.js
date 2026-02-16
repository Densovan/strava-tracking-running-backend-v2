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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StravaService = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const STRAVA_API_URL = "https://www.strava.com/api/v3";
class StravaService {
    static getAuthUrl(redirectUri) {
        return `https://www.strava.com/oauth/authorize?client_id=${this.clientId}&redirect_uri=${redirectUri}&response_type=code&scope=activity:read_all`;
    }
    static exchangeToken(code) {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield axios_1.default.post("https://www.strava.com/oauth/token", {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                code,
                grant_type: "authorization_code",
            });
            return response.data;
        });
    }
    static refreshToken(refreshToken) {
        return __awaiter(this, void 0, void 0, function* () {
            const response = yield axios_1.default.post("https://www.strava.com/oauth/token", {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                refresh_token: refreshToken,
                grant_type: "refresh_token",
            });
            return response.data;
        });
    }
    static getActivities(accessToken, before, after) {
        return __awaiter(this, void 0, void 0, function* () {
            const params = { per_page: 200 };
            if (before)
                params.before = before;
            if (after)
                params.after = after;
            const response = yield axios_1.default.get(`${STRAVA_API_URL}/athlete/activities`, {
                headers: { Authorization: `Bearer ${accessToken}` },
                params,
            });
            return response.data;
        });
    }
}
exports.StravaService = StravaService;
StravaService.clientId = process.env.STRAVA_CLIENT_ID;
StravaService.clientSecret = process.env.STRAVA_CLIENT_SECRET;
//# sourceMappingURL=StravaService.js.map