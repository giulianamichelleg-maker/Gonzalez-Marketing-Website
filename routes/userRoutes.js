
import express from "express";
import UserController from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Todas as rotas exigem autenticação e permissão de administrador
router.use(authMiddleware, adminMiddleware);

router.post("/", UserController.createUser);
router.get("/", UserController.getAllUser);
router.get("/:id", UserController.getUserById);
router.put("/:id", UserController.updateUser);
router.patch("/:id/deactivate", UserController.deactivateUser);
router.patch("/:id/activate", UserController.activateUser);

export default router;
