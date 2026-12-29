
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const authMiddleware = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Acesso negado. Token não informado."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id);

        if (!user || !user.active) {
            return res.status(401).json({
                message: "Usuário inválido ou desativado."
            });
        }

        req.user = {
            id: user._id,
            role: user.role,
            name: user.name,
            email: user.email
        };

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Token inválido ou expirado."
        });

    }
};

export default authMiddleware;
