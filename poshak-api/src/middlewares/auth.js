import jwt from "../utils/jwt.js";

 const auth= (req,res,next)=>{
    // console.log(req.headers.cookie);
    const data=req.headers.cookie;
   let token= data?.split("=")[1];

    if(!token){
      return  res.status(401).json({message:"Unauthorized"});
    }

try{
    const verifyToken= jwt.verifyToken(token);
    req.user=verifyToken;
}catch(error){
res.status(400).json({message:"Invalid Token"});
}
next();
 }

 export default auth;
