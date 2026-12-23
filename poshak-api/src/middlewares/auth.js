import jwt from "../utils/jwt.js";

const auth = (req, res, next) => {
    // console.log(req.headers.host, req.headers.cookie);
  const authHeader = req.headers.authorization;
  let token;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else {
    const data = req.headers.cookie;
    token = data?.split("=")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    req.user = jwt.verifyToken(token);
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid Token" });
  }
};

export default auth;
