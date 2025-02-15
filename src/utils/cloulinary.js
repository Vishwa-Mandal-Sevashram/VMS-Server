import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import { ApiError } from "./ApiError.js"
import streamifier from 'streamifier'
import sharp from 'sharp'

//cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View Credentials' below to copy your API secret
});

// const uploadOnCloudinary = async (localFilePath) => {
//     try {
//         if(!localFilePath) return null;

//         // console.log(localFilePath);

//         //upload the file on cloudinary
//         const uploadResult = await cloudinary.uploader.upload(localFilePath, {
//             resource_type: 'auto'
//         })

//         if(!uploadResult){
//             throw new ApiError(400, "Something went Wrong while uploading image! Make sure you have stable internet connection!");
//         }

//         console.log("file is uploaded on cloudinary ", uploadResult.url);
//         fs.unlinkSync(localFilePath);
//         return uploadResult;
//     } catch (error) {
//         fs.unlinkSync(localFilePath); //remove the locally saved temp file as the upload opration got failed
//         return null;
//     }
// }

const uploadOnCloudinary = async (fileBuffer) => {

   try {

    if (!fileBuffer || fileBuffer.length === 0) {
        throw new Error("Invalid file buffer: Buffer is empty");
      }
      
      console.log("File Buffer Size:", fileBuffer.length);

     const compressedBuffer = await sharp(fileBuffer)
     .resize(800)
     .jpeg('webp')
     .webp({quality: 70})
     .toBuffer();
 
     return new Promise((resolve, reject) => {
         const stream = cloudinary.uploader.upload_stream({
             resource_type: 'image',
             format: 'webp',
         },
             (error, result) => {
             if (error) {
                 reject(error);
             } else {
                 resolve(result);
             }
         });
         streamifier.createReadStream(compressedBuffer).pipe(stream);
     });
   } catch (error) {
        console.log(error)
   }
};

const removeFromCloudinary = async(arrayOfImageNames) => {
    try{
        if(!arrayOfImageNames) return null;

        const deleteResult = await cloudinary.api.delete_resources(arrayOfImageNames);
        console.log(deleteResult)

        if(!deleteResult) {
            throw new ApiError(501, "Something Went wrong while uploading images")
        }
        console.log("files are removed from cloudinary");
        return deleteResult;

    } catch (error) {
        return error;
    }
}

const uploadAndExtractURL = async(buffer) => {
    const res = await uploadOnCloudinary(buffer)
    if(!res) {
        throw new ApiError(401,"Error while uploading images. Make sure you have stable internet connection")
    }
    // console.log(res.url)
    return res.url;
}

export {uploadOnCloudinary, removeFromCloudinary, uploadAndExtractURL};