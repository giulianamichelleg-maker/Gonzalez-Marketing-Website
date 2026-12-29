
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Gerar token JWT
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );
};

// Cadastrar usuário
const register = async (data) => {

    const { name, email, password, sector } = data;

    if (!name || !email || !password || !sector) {
        const error = new Error("Todos os campos devem ser preenchidos");
        error.statusCode = 400;
        throw error;
    }

    if (password.length < 6) {
        const error = new Error("A senha deve ter pelo menos 6 caracteres");
        error.statusCode = 400;
        throw error;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const userExists = await User.findOne({
        email: normalizedEmail
    });

    if (userExists) {
        const error = new Error("Esse e-mail já está cadastrado");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: "administrator",
        sector,
        active: true
    });

    return user;
};

// Fazer login
const login = async (data) => {

    const { email, password } = data;

    if (!email || !password) {
        const error = new Error("Informe o e-mail e a senha");
        error.statusCode = 400;
        throw error;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    }).select("+password");

    if (!user) {
        const error = new Error("E-mail ou senha incorretos");
        error.statusCode = 401;
        throw error;
    }

    if (!user.active) {
        const error = new Error("Esta conta está desativada");
        error.statusCode = 403;
        throw error;
    }

    const passwordMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!passwordMatch) {
        const error = new Error("E-mail ou senha incorretos");
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user);

    const userData = user.toObject();
    delete userData.password;

    return {
        token,
        user: userData
    };
};

export default {
    register,
    login
};
