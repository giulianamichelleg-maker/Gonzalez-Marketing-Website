
import express from "express";
import AuthController from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Cadastro
router.post("/register", AuthController.register);

// Login
router.post("/login", AuthController.login);

// Verificar usuário autenticado
router.get("/me", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Usuário autenticado",
        user: req.user
    });
});

export default router;
