import dotenv from "dotenv";
dotenv.config();

const config={
    port: process.env.PORT || 5000,
    mongodbURL:process.env.MONGODB_URL || "",
    apiUrl:process.env.APP_URL || "",
}

export default config;