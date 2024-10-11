import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import {Subscriber} from '../models/subscribers.model.js'
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";

const subscribe = asyncHandler( async( req, res) => {
    const {email} = req.body
    // console.log(req.body)

    if(!email) throw new ApiError(400, 'No email provided! Please provide your email')

    const subscribe = new Subscriber({
        email
    })

    const isSubscribed = await subscribe.save()

    if(!isSubscribed) throw new ApiError(400, "Failed To subscribe")

    res.status(201).json(new ApiResponse(201, isSubscribed, "Successfully Subscribed!"))
})

const getSubscribers = asyncHandler ( async( re1, res) => {
    const subscribers = await Subscriber.find({})

    if(!subscribers) throw new ApiError(404, "No subscribers Found")

    return res.status(200).json(new ApiResponse(200, subscribers, "Subscribers fetched successfully1"))

    

    
})

export { subscribe, getSubscribers}