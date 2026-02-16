"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../controllers/AuthController");
const ActivityController_1 = require("../controllers/ActivityController");
const router = (0, express_1.Router)();
// Auth routes
router.get("/auth/login", AuthController_1.AuthController.login);
router.get("/auth/callback", AuthController_1.AuthController.callback);
// Activity routes
router.get("/activities", ActivityController_1.ActivityController.getActivities);
router.get("/activities/summary", ActivityController_1.ActivityController.getSummary);
exports.default = router;
//# sourceMappingURL=index.js.map