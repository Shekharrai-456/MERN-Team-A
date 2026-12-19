import mongoose from "mongoose";
import config from "./config.js";


const connectDB= async ()=>{
    if (!config.mongodbURL) {
        console.log("MongoDB connection string is not configured");
        return;
    }

    try{
       await mongoose.connect(config.mongodbURL);
        console.log("Database Connected successfully")
    }catch(error){
        console.log(error)
    }
} 

export default connectDB;