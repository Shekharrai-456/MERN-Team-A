import { v2 as cloudinary } from "cloudinary";
import config from "./config.js";

const cloudinaryConfig =  () => {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
  });
console.log("Cloudinary is connected successfully");
};

export default cloudinaryConfig;
