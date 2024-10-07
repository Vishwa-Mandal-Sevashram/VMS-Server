import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import { Update } from "../models/updates.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";

const addNewUpdate = asyncHandler( async(req, res) => {
    const {title, description, address} = req.body
    // console.log(req.files)
    console.log(req.body)
    const images = req.files
    console.log(images)

    //code for generating unique id's
    const updates = await Update.find({});
    let id;

    if(!updates) throw new ApiError(404, "Updates not found!")

    if (updates.length > 0) {   
        let lastUpdateArray = updates.slice(-1);
        let lastUpdate = lastUpdateArray[0];
        id = Number(lastUpdate.id) + 1;
    } else {
        id = 1;
    }

    let urls = []

    if(images) {
        const promises = images.map((image) =>  uploadAndExtractURL(image.path))
        urls = await Promise.all(promises)
    }

    console.log(urls)

    const update = new Update({
        id,
        title,
        description,
        address,
        images : urls 
    })

    const isCreated = await update.save()

    if(!isCreated) throw new ApiError(501, "New Update is not created! Please Try again")

    return res.status(201)
    .json(
        new ApiResponse(201, isCreated, "New Update created successfully!")
    )
})


const getUpdates = asyncHandler(async (req, res) => {
    const updates = await Update.find()
    console.log(updates)

    if(!updates) throw new ApiError(404, "Updates not found!")

    // if(updates <= 0) throw new ApiError(400, "Not added any update Yet.")

    res.status(200).json(new ApiResponse(200, updates, "Updates fethched successfully"))

})

const getSingleUpdate = asyncHandler(async (req, res) => {
    const {id} = req.params

    const update = await Update.findOne({id})
    // console.log(update)

    if(!update) throw new ApiError(404, "Update not found!")

    res.status(200).json(new ApiResponse(200, update, "Fetched update Successfully"))
})

const deleteUpdate = asyncHandler( async(req, res) => {
    const {id} = req.params

    const isDeleted = await Update.findOneAndDelete({id})
    if(!isDeleted) throw new ApiError(400, "Failed to delete Update!")

    res.status(201).json(new ApiResponse(201, isDeleted, "Deleted update Successfully!"))
})

const patchUpdate = asyncHandler( async(req, res) => {
    const {id} = req.params
    // const {newdata} = req.body

    // console.log('files -> ', req.files)
    console.log(req.body)
    // console.log(id)
    const data = req.body

    if(!data) throw new ApiError(400, "No data provided")

    const isUpdated = await Update.findOneAndUpdate({id: id}, {$set: data}, {
        new: true, runValidators: true
    })

    if(!isUpdated) throw new ApiError(400, "Update Failed")

    res.status(201).json(new ApiResponse(200, isUpdated, "Successfully Updated Data!"))
})


export { addNewUpdate, getUpdates, getSingleUpdate, deleteUpdate, patchUpdate }

