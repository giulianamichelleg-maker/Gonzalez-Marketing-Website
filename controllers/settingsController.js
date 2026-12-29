
import SettingsService from "../services/settingsService.js";

// Consultar configurações
const getSettings = async (req, res) => {
    try {
        const settings = await SettingsService.getSettings();

        return res.status(200).json(settings);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Atualizar configurações
const updateSettings = async (req, res) => {
    try {
        const settings = await SettingsService.updateSettings(req.body);

        return res.status(200).json({
            message: "Configurações atualizadas com sucesso.",
            settings
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

export default {
    getSettings,
    updateSettings
};
