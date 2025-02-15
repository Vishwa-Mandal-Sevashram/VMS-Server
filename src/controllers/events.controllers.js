import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import { Event } from '../models/events.model.js'
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";

const addNewEvent = asyncHandler(async (req, res) => {
    const { title, address, date, description, venue } = req.body
    const images = req.files
    console.log(images)

    let urls = []

    if (images) {
        const promises = images.map(async(image) => {
            return uploadAndExtractURL(image.buffer)
            // urls.push(url)
        })

        urls = await Promise.all(promises)
    }


    console.log(urls)
    const event = new Event({
        title,
        description,
        date,
        venue,
        images: urls
    })

    const isCreated = await event.save()

    if (!isCreated) throw new ApiError(501, "New event is not created! Please try again")

    return res.status(201).json(new ApiResponse(201, isCreated, "New Event created successfully"))
})

const getEvents = asyncHandler(async (req, res) => {
    const events = await Event.find({})
    console.log(events)

    if (!events) throw new ApiError(404, "Events not found")

    // if (events <= 0) throw new ApiError(400, "Not added any event yet")

    res.status(200).json(new ApiResponse(200, events, "Events fetched successfullty"))
})

const getSingleEvent = asyncHandler(async (req, res) => {
    const { id } = req.params

    const event = await Event.findById(id)

    if (!event) throw new ApiError(404, "Event not found!")

    res.status(200).json(new ApiResponse(200, event, "Fetched event successfully"))
})

const deleteEvent = asyncHandler(async (req, res) => {
    const { id } = req.params

    const isDeleted = await Event.findByIdAndDelete(id)

    if (!isDeleted) throw new ApiError("Failed to delete Event")

    res.status(201).json(new ApiResponse(201, isDeleted, "Successfully deleted event!"))
})

const patchEvent = asyncHandler(async (req, res) => {
    const { id } = req.params
    const data = req.body

    if (!data) throw new ApiError(400, "No data provided")

    const isUpdated = await Event.findOneAndUpdate({ id }, { $set: data }, { new: true, runValidators: true })

    if (!isUpdated) throw new ApiError(400, "Update Failed")

    res.status(201).json(new ApiResponse(201, isUpdated, "Successfully updated Event"))
})

export { addNewEvent, getEvents, getSingleEvent, deleteEvent, patchEvent }
