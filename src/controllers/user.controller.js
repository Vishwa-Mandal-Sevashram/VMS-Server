import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/user.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";
import jwt from 'jsonwebtoken'


const generateAccessAndRefreshToken = async(userId) => {
    try {
        const user = await User.findById(userId)

        if(!user) throw new ApiError(404, "User Not found")

        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken = refreshToken

        const updatedUser = await user.save({validateBeforeSave: false}) 

        return {refreshToken, accessToken}
    } catch (error) {
        throw new ApiError(401, "Something went wrong while generating access token and refresh token")
    }
}

const registerUser = asyncHandler( async(req,res) => {
    const {email, password, passwordConfirmation} = req.body
    
    if([email, password, passwordConfirmation].some((field) => field?.trim() === "")){
        throw new ApiError(400, "All fields required!")
    }

    const exsitedUser = await User.findOne({
        email: email
    })

    if(exsitedUser) {
        throw new ApiError(409, "User already exists!")
    }

    if(password !== passwordConfirmation) {
        throw new ApiError(409, "Password and confirmation password does not match!")
    }

    const user = new User({
        email,
        password,
    })

    const isCreated = await user.save()

    const createdUser = await User.findById(isCreated._id).select("-password -refreshToken")

    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registering the user!")
    }

    return res.status(201).json(new ApiResponse(200, createdUser, "User registered successfully"))
})


const loginUser = asyncHandler(async(req, res) => {
    const {email, password} = req.body

    if(!email) throw new ApiError(400, "Username or password is required")

    const user = await User.findOne({email})

    if(!user) {
        throw new ApiError(404, "User does not exist")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if(!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials")
    }

    const { accessToken, refreshToken} = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    return res.status(200).json(
        new ApiResponse(200, {
            user: loggedInUser, accessToken, refreshToken,
        },
        "Successful login"
    ))
}) 

const logoutUser = asyncHandler(async(req,res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: undefined
            }
        },
        {
            new: true
        }
    )

    return res
        .status(200).json(new ApiResponse(200, {}, "User logged out"))
})


export { registerUser, loginUser, logoutUser}