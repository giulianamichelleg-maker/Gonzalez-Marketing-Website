
import TeamService from "../services/teamService.js";

// Cadastrar integrante
const createTeamMember = async (req, res) => {
    try {
        const member = await TeamService.createTeamMember(req.body);

        return res.status(201).json({
            message: "Integrante cadastrado com sucesso.",
            member
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Listar integrantes ativos
const getAllTeamMembers = async (req, res) => {
    try {
        const members = await TeamService.getAllTeamMembers();

        return res.status(200).json(members);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Atualizar integrante
const updateTeamMember = async (req, res) => {
    try {
        const member = await TeamService.updateTeamMember(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            message: "Integrante atualizado com sucesso.",
            member
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Excluir integrante
const deleteTeamMember = async (req, res) => {
    try {
        const result = await TeamService.deleteTeamMember(req.params.id);

        return res.status(200).json(result);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

export default {
    createTeamMember,
    getAllTeamMembers,
    updateTeamMember,
    deleteTeamMember
};
