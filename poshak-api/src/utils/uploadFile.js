import { v2 as cloudinary } from "cloudinary";
const uploadFiles = async (files) => {
  const uploadedFiles = [];
  for (const file of files) {
    const result = await new Promise((res, rej) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "poshak-marketplace",
            allowed_formats: ["jpg", "png", "mp4", "webp"],
          },
          (error, data) => {
            if (error) {
              return rej(error);
            }
            return res(data);
          },
        )
        .end(file.buffer);
    });
    //   .then((data) => {
    //     console.log(data);
    //   })
    //   .catch((error) => console.log(error));
    uploadedFiles.push(result);
  }
  return uploadedFiles;
};

export default uploadFiles;
