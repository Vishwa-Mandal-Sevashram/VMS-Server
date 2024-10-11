import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import { Contact } from '../models/contact.model.js'
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";

const message = asyncHandler(async (req, res) => {
    const { firstName, lastName, email, message } = req.body

    const addContact = new Contact({
        firstName,
        lastName,
        email,
        message
    })

    const isCreated = await addContact.save()

    if (!isCreated) throw new ApiError(400, "Failed to contact!")

    return res.status(201).json(new ApiResponse(201, isCreated, "Message Sent!"))
})

const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({})

    if (!contacts) throw new ApiError(404, "No contacts found")

    return res.status(200).json(new ApiResponse(200, contacts, "Contacts fetched successfully1"))
})

export {message, getContacts}