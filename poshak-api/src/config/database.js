import mongoose from "mongoose";
import config from "./config.js";


const connectDB= async ()=>{
    try{
       await mongoose.connect(config.mongodbURL);
        console.log("Database Connected successfully")
    }catch(error){
        console.log(error)
    }
} 

export default connectDB;