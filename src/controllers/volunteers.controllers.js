import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import { Volunteer } from '../models/volunteers.model.js'
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";


const addVolunteer = asyncHandler(async (req, res) => {
    const { firstName, lastName, email, message } = req.body

    const volunteer = new Volunteer({
        firstName,
        lastName,
        email,
        message
    })

    const isCreated = await volunteer.save()

    if (!isCreated) throw new ApiError(400, "Failed to Create Volunteer")

    return res.status(201).json(new ApiResponse(201, isCreated, "New Volunteer created successfully"))
})

const getVolunteers = asyncHandler(async (req, res) => {
    const volunteers = await Volunteer.find({})

    if (!volunteers) throw new ApiError(404, "No volunteer found!")

    res.status(200).json(new ApiResponse(200, volunteers, "Volunteers fetched successfullty"))
})

export { addVolunteer, getVolunteers}