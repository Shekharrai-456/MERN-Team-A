import jwt from "../utils/jwt.js";

const auth = (req, res, next) => {
    const authorization = req.headers.authorization;
    const bearerToken =
        typeof authorization === "string" && authorization.startsWith("Bearer ")
            ? authorization.slice(7)
            : null;
    const cookieToken = req.headers.cookie
        ?.split(";")
        .map((item) => item.trim())
        .find((item) => item.startsWith("authToken="))
        ?.slice("authToken=".length);
    const token = bearerToken || cookieToken;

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
