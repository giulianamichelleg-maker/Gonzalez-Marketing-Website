
import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        position: {
            type: String,
            required: true,
            trim: true
        },
        bio: {
            type: String,
            required: true,
            trim: true
        },
        photo: {
            type: String,
            default: ""
        },
        email: {
            type: String,
            default: "",
            lowercase: true,
            trim: true
        },
        socialLinks: {
            instagram: {
                type: String,
                default: ""
            },
            linkedin: {
                type: String,
                default: ""
            }
        },
        order: {
            type: Number,
            default: 0
        },
        active: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

const TeamMember = mongoose.model("TeamMember", teamMemberSchema);

export default TeamMember;
