
import ServiceService from "../services/serviceService.js";

const createService = async (req, res) => {
    try {
        const service = await ServiceService.createService(req.body);

        return res.status(201).json({
            message: "Serviço cadastrado com sucesso.",
            service
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const getAllServices = async (req, res) => {
    try {
        const services = await ServiceService.getAllServices();

        return res.status(200).json(services);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const getServiceBySlug = async (req, res) => {
    try {
        const service = await ServiceService.getServiceBySlug(req.params.slug);

        return res.status(200).json(service);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const updateService = async (req, res) => {
    try {
        const service = await ServiceService.updateService(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            message: "Serviço atualizado com sucesso.",
            service
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const deleteService = async (req, res) => {
    try {
        const result = await ServiceService.deleteService(req.params.id);

        return res.status(200).json(result);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

export default {
    createService,
    getAllServices,
    getServiceBySlug,
    updateService,
    deleteService
};
