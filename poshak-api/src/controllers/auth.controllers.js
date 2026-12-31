import authServices from "../services/auth.services.js";
import jwt from "../utils/jwt.js";

const login = async (req, res) => {
  try {
    const data = await authServices.login(req.body);

    const token = jwt.generateToken({
      _id: data._id,
      email: data.email,
      roles: data.roles,
    });
    res.cookie("authToken", token, {
      maxAge: 24 * 60 * 60 * 1000, // just for one day
    });
    res.json({ token, ...data });
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

const register = async (req, res) => {
  try {
    const data = await authServices.register(req.body);
    const token = jwt.generateToken({
      _id: data._id,
      email: data.email,
      roles: data.roles,
    });
    res.json({ token, ...data });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const logout = async (req, res) => {
  try {
    res.clearCookie("authToken");
    res.json({ message: "Logout successfully" });
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const data = await authServices.forgotPassword(req.body);
    res.json(data);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};
const resetPassword = async (req, res) => {
  try {
    const data = await authServices.resetPassword(req.body);
    res.json(data);
  } catch (error) {
    res.status(error.statusCode || 400).json({ message: error.message });
  }
};

export default { login, register, logout, forgotPassword, resetPassword };
