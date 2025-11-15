import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import env from "../config/env.config";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: true, // Return "https" URLs by setting secure: true
});

export const uploadOnCloudinary = async (localFilePath: string) => {
  try {
    if (!localFilePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    console.log("file uploaded on cloudinary", response);
    return response;
  } catch (error) {
    console.error({ error });
    fs.unlinkSync(localFilePath);
  }
};
