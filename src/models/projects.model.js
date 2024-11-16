import mongoose  from "mongoose";

const projectSchema = new mongoose.Schema({
    id: {
        type: String,
        unique: true
    },
    title : {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    shortDescription: {
        type: String,
    },
    images: {
        type: [String]
    }
}, {timestamps: true})

export const Project = mongoose.model('Project', projectSchema)