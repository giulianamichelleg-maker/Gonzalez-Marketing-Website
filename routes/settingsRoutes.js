
import express from "express";
import SettingsController from "../controllers/settingsController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Rota pública
router.get("/", SettingsController.getSettings);

// Rota exclusiva do administrador
router.put(
    "/",
    authMiddleware,
    adminMiddleware,
    SettingsController.updateSettings
);

export default router;
