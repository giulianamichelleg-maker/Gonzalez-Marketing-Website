
import Service from "../models/service.js";

// Cadastrar serviço
const createService = async (data) => {
    const { title, slug, shortDescription, description, image } = data;

    if (!title || !slug || !shortDescription || !description) {
        const error = new Error("Preencha todos os campos obrigatórios.");
        error.statusCode = 400;
        throw error;
    }

    const normalizedSlug = slug.trim().toLowerCase();

    const serviceExists = await Service.findOne({
        slug: normalizedSlug
    });

    if (serviceExists) {
        const error = new Error("Já existe um serviço com esse slug.");
        error.statusCode = 409;
        throw error;
    }

    return await Service.create({
        title,
        slug: normalizedSlug,
        shortDescription,
        description,
        image
    });
};

// Listar serviços públicos
const getAllServices = async () => {
    return await Service.find({ active: true }).sort({ createdAt: -1 });
};

// Consultar serviço pelo slug
const getServiceBySlug = async (slug) => {
    const service = await Service.findOne({
        slug: slug.toLowerCase(),
        active: true
    });

    if (!service) {
        const error = new Error("Serviço não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    return service;
};

// Atualizar serviço
const updateService = async (id, data) => {
    const service = await Service.findById(id);

    if (!service) {
        const error = new Error("Serviço não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    if (data.slug) {
        data.slug = data.slug.trim().toLowerCase();

        const slugExists = await Service.findOne({
            slug: data.slug,
            _id: { $ne: id }
        });

        if (slugExists) {
            const error = new Error("Esse slug já está sendo utilizado.");
            error.statusCode = 409;
            throw error;
        }
    }

    const allowedFields = [
        "title",
        "slug",
        "shortDescription",
        "description",
        "image",
        "active"
    ];

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            service[field] = data[field];
        }
    });

    await service.save();

    return service;
};

// Excluir serviço
const deleteService = async (id) => {
    const service = await Service.findById(id);

    if (!service) {
        const error = new Error("Serviço não encontrado.");
        error.statusCode = 404;
        throw error;
    }

    await Service.findByIdAndDelete(id);

    return { message: "Serviço excluído com sucesso." };
};

export default {
    createService,
    getAllServices,
    getServiceBySlug,
    updateService,
    deleteService
};
