
import express from "express";
import TeamController from "../controllers/teamController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Rota pública
router.get("/", TeamController.getAllTeamMembers);

// Rotas exclusivas do administrador
router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    TeamController.createTeamMember
);

router.put(
    "/:id",
    authMiddleware,
    adminMiddleware,
    TeamController.updateTeamMember
);

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    TeamController.deleteTeamMember
);

export default router;
