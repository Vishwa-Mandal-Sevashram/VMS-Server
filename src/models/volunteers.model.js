import mongoose from 'mongoose'

const volunteerSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true
    },
    message: {
        type: String,
    }
})


export const Volunteer = mongoose.model('Volunteer', volunteerSchema)
