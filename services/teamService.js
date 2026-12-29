
import TeamMember from "../models/teamMember.js";

// Cadastrar integrante
const createTeamMember = async (data) => {
    const {
        name,
        position,
        bio,
        photo,
        email,
        socialLinks,
        order,
        active
    } = data;

    if (!name || !position || !bio) {
        const error = new Error("Preencha todos os campos obrigatórios.");
        error.statusCode = 400;
        throw error;
    }

    const member = await TeamMember.create({
        name,
        position,
        bio,
        photo,
        email,
        socialLinks,
        order,
        active: active ?? true
    });

    return member;
};

// Listar integrantes ativos
const getAllTeamMembers = async () => {
    return await TeamMember.find({
        active: true
    }).sort({ order: 1, name: 1 });
};

// Atualizar integrante
const updateTeamMember = async (id, data) => {
    const member = await TeamMember.findById(id);

    if (!member) {
        const error = new Error("Integrante não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    const allowedFields = [
        "name",
        "position",
        "bio",
        "photo",
        "email",
        "socialLinks",
        "order",
        "active"
    ];

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            member[field] = data[field];
        }
    });

    await member.save();

    return member;
};

// Excluir integrante
const deleteTeamMember = async (id) => {
    const member = await TeamMember.findById(id);

    if (!member) {
        const error = new Error("Integrante não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    await TeamMember.findByIdAndDelete(id);

    return {
        message: "Integrante excluído com sucesso."
    };
};

export default {
    createTeamMember,
    getAllTeamMembers,
    updateTeamMember,
    deleteTeamMember
};
