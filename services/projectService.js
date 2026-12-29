
import Project from "../models/project.js";

// Cadastrar projeto
const createProject = async (data) => {
    const {
        title,
        category,
        description,
        image,
        images,
        client,
        projectUrl,
        published
    } = data;

    if (!title || !category || !description || !image) {
        const error = new Error("Preencha todos os campos obrigatórios.");
        error.statusCode = 400;
        throw error;
    }

    const project = await Project.create({
        title,
        category,
        description,
        image,
        images,
        client,
        projectUrl,
        published: published ?? false
    });

    return project;
};

// Listar projetos publicados
const getAllProjects = async () => {
    return await Project.find({
        published: true
    }).sort({ createdAt: -1 });
};

// Consultar projeto específico
const getProjectById = async (id) => {
    const project = await Project.findOne({
        _id: id,
        published: true
    });

    if (!project) {
        const error = new Error("Projeto não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    return project;
};

// Atualizar projeto
const updateProject = async (id, data) => {
    const project = await Project.findById(id);

    if (!project) {
        const error = new Error("Projeto não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    const allowedFields = [
        "title",
        "category",
        "description",
        "image",
        "images",
        "client",
        "projectUrl",
        "published"
    ];

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            project[field] = data[field];
        }
    });

    await project.save();

    return project;
};

// Excluir projeto
const deleteProject = async (id) => {
    const project = await Project.findById(id);

    if (!project) {
        const error = new Error("Projeto não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    await Project.findByIdAndDelete(id);

    return {
        message: "Projeto excluído com sucesso."
    };
};

export default {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};
