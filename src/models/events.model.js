import mongoose  from "mongoose";

const eventSchema = new mongoose.Schema({
    id: {
        type: String, 
        required: true
    },
    title : {
        type: String,
        required: true
    },
    venue: {
        type: String,
        required: true
    },
    date: {
        type: Date
    },
    time: {
        type: Date
    },
    description: {
        type: String,
        required: true
    },
    images: {
        type: [String]
    }
}, {timestamps: true})

export const Event = mongoose.model('Event', eventSchema)