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
exports.AuthController = void 0;
const SyncService_1 = require("../services/SyncService");
const StravaService_1 = require("../services/StravaService");
class AuthController {
    static login(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const redirectUri = `${req.protocol}://${req.get("host")}/api/auth/callback`;
            const authUrl = StravaService_1.StravaService.getAuthUrl(redirectUri);
            res.redirect(authUrl);
        });
    }
    static callback(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { code } = req.query;
                if (!code)
                    return res.status(400).send("No code provided");
                const tokenData = yield StravaService_1.StravaService.exchangeToken(code);
                const accessToken = tokenData.access_token;
                // Sync activities after login in background
                SyncService_1.SyncService.syncActivities(accessToken).catch(err => console.error("Sync error:", err));
                // Redirect back to frontend
                res.redirect("http://localhost:5173/"); // Frontend URL
            }
            catch (error) {
                res.status(500).json({ message: "Auth callback error", error });
            }
        });
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map