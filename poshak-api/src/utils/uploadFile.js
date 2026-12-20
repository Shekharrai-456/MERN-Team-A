import { v2 as cloudinary } from "cloudinary";

const uploadFiles = async (files) => {
  const uploadedFiles = await Promise.all(
    files.map((file) => {
      return new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "Poshak-Marketplace",
              allowed_formats: ["jpg", "png", "webp"],
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            },
          )
          .end(file.buffer);
      });
    }),
  );
  return uploadedFiles;
};
export default uploadFiles;
