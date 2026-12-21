import userServices from "../services/user.services.js";
import jwt from "../utils/jwt.js";

const getUsers = async (req, res) => {
  const users = await userServices.getUsers();
  res.json(users);
};

const getUserByID = async (req, res) => {
  const id = req.params.userID;

  const user = await userServices.getUsersByID(id);

  if (!user) {
    return res.send("User not found.");
  }
  res.json(user);
};

const getAuthUser = async (req, res) => {
  const userId = req.user?._id ?? req.user?.id;
  if (!userId) {
    return res.status(401).json({ message: "Authenticated user ID is missing" });
  }

  const user = await userServices.getUsersByID(userId);

  if (!user) {
    return res.send("User not Found");
  }
  res.json(user);
};

const createUser = async (req, res) => {
  try {
    // let avatar=null;
    //         if(req.file){
    //             const uploadedFiles= await uploadFiles([req.file])
    //             avatar={
    //                 url:uploadFiles[0].secure_url,
    //                 public_id:uploadedFiles[0].public_id,
    //             };
    //         }
    const createdUser = await userServices.createUser(req.body);
    const token= jwt.generateToken(createdUser);

    res.json({...createdUser},token);
  } catch (error) {
    res.status(400).json(error.message);
  }
};

export default {
  createUser,
  getAuthUser,
  getUserByID,
  getUsers,
};
