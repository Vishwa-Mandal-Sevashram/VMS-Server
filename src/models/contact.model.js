import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String
    },
    email: {
        type: String,
         required: true
    },
    subject: String,
    message: {
        type: String,
        required: true
    }
})

export const Contact = mongoose.model('Contact', contactSchema)