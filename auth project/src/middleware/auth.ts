import jwt from "jsonwebtoken";
import User from "../models/user.js";
import type { Request, Response, NextFunction } from "express";

interface TokenPayload {
    userId: string;
    role: "user" | "admin"
}




 const verifyJWT = async (req: any, res: Response, next: NextFunction)=>
 {
   
   
    try
    {
      
        const token = req.cookies.accessToken;
          if(!token)
        {
            return res.status(401).json({
                message:"no token provided "
            })
        }
// const token  = authHeader.split(" ")[1];
const decode = jwt.verify(
    token,
    process.env.JWT_SECRET || "") as unknown as TokenPayload;

console.log("TOKEN VALID",decode)
const user = await User.findById(decode.userId).select("-password")
if(!user)
{
    return res.status(401).json({
        message:"User not found"
    })
}

req.user = user;    

next();
    }
    catch(error: any)
    {
        console.log("TOKEN ERROR", error?.message)
        return res.status(401).json({
            message:"Invalid token"
    })
}
 }  

 const allowedRoles = (roles: string[])=>
 {
    return (req: any, res: Response, next: NextFunction)=>
    {
        if(!roles.includes(req.user.role))
        {
                        return res.status(403).json({
                             message:"Access denied"
        }) 
        }
        next();
    }
 }

 export default verifyJWT;
 export { allowedRoles };