import mongoose  from "mongoose";

const updateSchema = new mongoose.Schema({
    id: {
        type: String,
        unique: true
    },
    title : {
        type: String,
        required: true
    },
    address: String,
    description: {
        type: String,
        required: true
    },
    images: {
        type: [String]
    }
}, {timestamps: true})

export const Update = mongoose.model('Update', updateSchema)