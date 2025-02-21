import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadAndExtractURL, removeFromCloudinary, uploadOnCloudinary } from "../utils/cloulinary.js";
import {Project} from '../models/projects.model.js'
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import axios from "axios";


const addNewProject = asyncHandler( async (req, res) => {
    const { formData, urls } = req.body
    
    console.log(req.body)
    //code for generating unique id's
    const projects = await Project.find({});
    let id;

    if (projects.length > 0) {
        let lastUpdateArray = projects.slice(-1);
        let lastUpdate = lastUpdateArray[0];
        id = Number(lastUpdate.id) + 1;
    } else {
        id = 1;
    }

    //check if images are present with request if attached, then upload on cloudinary
    // let urls = []

    // if(images) {
    //     const promises = images.map((image) =>  uploadAndExtractURL(image.buffer))
    //     urls = await Promise.all(promises)
    // }

    console.log(urls)
    //create new project into database
    const project = new Project({
        id,
        title : formData.title,
        description: formData.description,
        shortDescription : formData.shortDescription,
        images: urls
    })

    const isCreated = await project.save()

    if(!isCreated) throw new ApiError(400, 'New Project is not created! Please try again')

    //return response 
    return res.status(201).json(new ApiResponse(201, isCreated, "New Project added successfully!"))

})

const getProjects = asyncHandler( async(req, res) => {

    const projects = await Project.find({})

    if(!projects) throw new ApiError(404, "No projects found")

    return res.status(200).json(new ApiResponse(200, projects, "Projects fetched successfully1"))
})

const getSingleProject = asyncHandler( async(req, res) => {
    const {id} = req.params
    
    const project = await Project.findOne({id})
    // console.log(project)

    if(!project) throw new ApiError(404, "Project not found!")

    res.status(200).json(new ApiResponse(200, project, "Fetched Update successfully!"))
})

const deleteProject = asyncHandler( async(req, res) => {
    const {id} = req.params

    const isDeleted = await Project.findOneAndDelete({id})

    if(!isDeleted) throw new ApiError(400, "Failed to delete Project")

    res.status(201).json(new ApiResponse(201, isDeleted, "Project deleted successfully"))
})

const patchProject = asyncHandler( async(req, res) => {
    const {id} = req.params
    const data= req.body
    
    if(!data) throw new ApiError(400, "No data provided")

    const isUpdated = await Project.findOneAndUpdate({id}, {$set: data}, {new: true, runValidators: true})

    if(!isUpdated) throw new ApiError(400, "Update Failed")

    res.status(201).json(new ApiResponse(201, isUpdated, "Successfully updated Project"))
})

export {addNewProject, getProjects, getSingleProject, deleteProject, patchProject}