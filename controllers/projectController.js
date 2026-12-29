
import ProjectService from "../services/projectService.js";

// Cadastrar projeto
const createProject = async (req, res) => {
    try {
        const project = await ProjectService.createProject(req.body);

        return res.status(201).json({
            message: "Projeto cadastrado com sucesso.",
            project
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Listar projetos publicados
const getAllProjects = async (req, res) => {
    try {
        const projects = await ProjectService.getAllProjects();

        return res.status(200).json(projects);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Consultar projeto específico
const getProjectById = async (req, res) => {
    try {
        const project = await ProjectService.getProjectById(req.params.id);

        return res.status(200).json(project);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Atualizar projeto
const updateProject = async (req, res) => {
    try {
        const project = await ProjectService.updateProject(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            message: "Projeto atualizado com sucesso.",
            project
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

// Excluir projeto
const deleteProject = async (req, res) => {
    try {
        const result = await ProjectService.deleteProject(req.params.id);

        return res.status(200).json(result);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

export default {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};
