
const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== "administrator") {
        return res.status(403).json({
            message: "Acesso permitido apenas para administradores."
        });
    }

    next();
};

export default adminMiddleware;
