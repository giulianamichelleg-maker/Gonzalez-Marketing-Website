
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        category: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String,
            required: true
        },
        images: {
            type: [String],
            default: []
        },
        client: {
            type: String,
            default: "",
            trim: true
        },
        projectUrl: {
            type: String,
            default: ""
        },
        published: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
