
import bcrypt from "bcryptjs";
import User from "../models/user.js";

// Criar usuário
const createUser = async (data) => {

    const {
        name,
        email,
        password,
        role,
        sector
    } = data;

    if (!name || !email || !password || !role || !sector) {
        const error = new Error("Todos os campos devem ser preenchidos");
        error.statusCode = 400;
        throw error;
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        const error = new Error("Esse usuário já existe");
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        sector,
        active: true
    });

    return user;
};

// Listar todos os usuários
const getAllUser = async () => {

    return await User.find();

};

// Buscar usuário por ID
const getUserById = async (id) => {

    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Atualizar usuário
const updateUser = async (id, data) => {

    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    if (data.email && data.email !== user.email) {

        const userExists = await User.findOne({
            email: data.email
        });

        if (userExists) {
            const error = new Error("Esse e-mail já está cadastrado");
            error.statusCode = 400;
            throw error;
        }
    }

    const updatedData = { ...data };

    if (updatedData.password) {
        updatedData.password = await bcrypt.hash(
            updatedData.password,
            10
        );
    }

    Object.assign(user, updatedData);

    await user.save();

    return user;
};

// Desativar usuário
const deactivateUser = async (id) => {

    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    user.active = false;

    await user.save();

    return user;
};

// Ativar usuário
const activateUser = async (id) => {

    const user = await User.findById(id);

    if (!user) {
        const error = new Error("Usuário não encontrado");
        error.statusCode = 404;
        throw error;
    }

    user.active = true;

    await user.save();

    return user;
};

export default {
    createUser,
    getAllUser,
    getUserById,
    updateUser,
    deactivateUser,
    activateUser
};
