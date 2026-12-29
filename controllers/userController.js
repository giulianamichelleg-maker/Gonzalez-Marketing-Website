
import UserService from "../services/userService.js";

// Criar usuário
const createUser = async (req, res) => {

    try {

        const user = await UserService.createUser(req.body);

        res.status(201).json({
            message: "Usuário criado com sucesso",
            user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Listar usuários
const getAllUser = async (req, res) => {

    try {

        const users = await UserService.getAllUser();

        res.status(200).json(users);

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Buscar usuário por ID
const getUserById = async (req, res) => {

    try {

        const user = await UserService.getUserById(req.params.id);

        res.status(200).json(user);

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Atualizar usuário
const updateUser = async (req, res) => {

    try {

        const user = await UserService.updateUser(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Usuário atualizado com sucesso",
            user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Desativar usuário
const deactivateUser = async (req, res) => {

    try {

        const user = await UserService.deactivateUser(req.params.id);

        res.status(200).json({
            message: "Usuário desativado com sucesso",
            user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

// Ativar usuário
const activateUser = async (req, res) => {

    try {

        const user = await UserService.activateUser(req.params.id);

        res.status(200).json({
            message: "Usuário ativado com sucesso",
            user
        });

    } catch (error) {

        res.status(error.statusCode || 500).json({
            message: error.message
        });

    }
};

export default {
    createUser,
    getAllUser,
    getUserById,
    updateUser,
    deactivateUser,
    activateUser
};
