import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import { Update } from "../models/updates.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";

const addNewUpdate = asyncHandler( async(req, res) => {
    const {title, description, address} = req.body
    console.log(req.files)
    console.log(req.body)
    const images = req.files


    let urls = []

    if(images) {
        const promises = images.map((image) =>  uploadAndExtractURL(image.path))
        urls = await Promise.all(promises)
    }

    console.log(urls)

    const update = new Update({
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


export { addNewUpdate }

