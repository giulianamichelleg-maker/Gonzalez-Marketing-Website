
import express from "express";
import ServiceController from "../controllers/serviceController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Rotas públicas
router.get("/", ServiceController.getAllServices);
router.get("/:slug", ServiceController.getServiceBySlug);

// Rotas exclusivas do administrador
router.post("/", authMiddleware, adminMiddleware, ServiceController.createService);
router.put("/:id", authMiddleware, adminMiddleware, ServiceController.updateService);
router.delete("/:id", authMiddleware, adminMiddleware, ServiceController.deleteService);

export default router;
