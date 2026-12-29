
import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            default: "Gonzalez Marketing",
            trim: true
        },
        slogan: {
            type: String,
            default: "",
            trim: true
        },
        about: {
            type: String,
            default: "",
            trim: true
        },
        logo: {
            type: String,
            default: ""
        },
        email: {
            type: String,
            default: "",
            trim: true,
            lowercase: true
        },
        phone: {
            type: String,
            default: ""
        },
        whatsapp: {
            type: String,
            default: ""
        },
        address: {
            type: String,
            default: ""
        },
        socialLinks: {
            instagram: { type: String, default: "" },
            facebook: { type: String, default: "" },
            linkedin: { type: String, default: "" },
            youtube: { type: String, default: "" }
        },
        seo: {
            title: { type: String, default: "" },
            description: { type: String, default: "" }
        }
    },
    { timestamps: true }
);

const SiteSettings = mongoose.model("SiteSettings", siteSettingsSchema);

export default SiteSettings;
