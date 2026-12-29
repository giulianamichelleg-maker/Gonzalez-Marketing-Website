
import AuthService from "../services/authService.js";

// Cadastro
const register = async (req, res) => {

    try {

        const user = await AuthService.register(req.body);

        res.status(201).json({
            message: "Usuário cadastrado com sucesso",
            user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Login
const login = async (req, res) => {

    try {

        const result = await AuthService.login(req.body);

        res.status(200).json({
            message: "Login realizado com sucesso",
            token: result.token,
            user: result.user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

export default {
    register,
    login
};
