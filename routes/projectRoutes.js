
import express from "express";
import ProjectController from "../controllers/projectController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Rotas públicas
router.get("/", ProjectController.getAllProjects);
router.get("/:id", ProjectController.getProjectById);

// Rotas exclusivas do administrador
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    ProjectController.createProject
);

router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    ProjectController.updateProject
);

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    ProjectController.deleteProject
);

export default router;
