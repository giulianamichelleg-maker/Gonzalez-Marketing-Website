
import SiteSettings from "../models/siteSettings.js";

// Consultar configurações institucionais
const getSettings = async () => {
    let settings = await SiteSettings.findOne();

    if (!settings) {
        settings = await SiteSettings.create({});
    }

    return settings;
};

// Atualizar configurações institucionais
const updateSettings = async (data) => {
    const allowedFields = [
        "companyName",
        "slogan",
        "about",
        "logo",
        "email",
        "phone",
        "whatsapp",
        "address",
        "socialLinks",
        "seo"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    });

    const settings = await SiteSettings.findOneAndUpdate(
        {},
        { $set: updateData },
        {
            new: true,
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    return settings;
};

export default {
    getSettings,
    updateSettings
};
