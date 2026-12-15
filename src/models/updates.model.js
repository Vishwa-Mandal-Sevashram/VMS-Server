import mongoose  from "mongoose";

const updateSchema = new mongoose.Schema({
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