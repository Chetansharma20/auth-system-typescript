import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { generateTokens } from "../utils/generateTokens.js";
import { accessCookieOptions, refreshCookieOptions } from "../utils/cookieHelper.js";
import type { Request, Response } from "express";

export const register = async (req: Request, res: Response)=>
{
    try
    {
        const {name,email,password, role} = req.body;


        if(!name || !email || !password)
        {
            return res.status(400).json({
                message:"Please provide all required fields"
            })
        }

        const exisitingUser = await User.findOne({ email })
        if(exisitingUser)
        {
            return res.status(400).json({
                message:"User already exists"
            })

        }


        const hashedPassword = await bcrypt.hash(password,10)


         const user = await User.create({
            name, email, role, password: hashedPassword
         
         })
         res.status(201).json({
            data:{
                user
            },
            message:"user registered successfully",
         })
         
        }
        catch(error: any)
        {
            console.log(error)

            res.status(500).json({
                message:"Server error"
            })
        }

}

export const fetchUsers = async (req: Request, res: Response)=>
{
    console.log("middleware hit");
    try
    {
        const users = await User.find()
        res.status(200).json({
            data:{
                users
            },
            message:"users fetched successfully"
        })
    }
    catch(error: any)
    {
        console.log(error)
        res.status(500).json({
            message:"Server error"
        })
    }
}

export const login = async (req: Request, res: Response)=>
{
   
    try
    {
        const { email,password } = req.body;
        console.log(req.body)
        if(!email || !password)
        {
            return res.status(400).json({
                message:"Please provide all required fields"  
             })
        }

        const user = await User.findOne({ email })

        if(!user)
        {
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        if(!user.password)
        {
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch)
        {
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }
         const {accessToken, refreshToken} = generateTokens(user);

       

      

                user.refreshToken = refreshToken;
                await user.save();


    res.cookie(
        "accessToken",
        accessToken,
       accessCookieOptions
      
    );

    res.cookie(
        "refreshToken",
        refreshToken,
       refreshCookieOptions
    )


    res.status(200).json({
        message:"Login successful",
        user
       
    })
}
catch(error: any)
{
    console.log(error)
    res.status(500).json({
        message:"Server error"
    })
}

}
export const logout = async (req: Request, res: Response)=>
{

    try
    {
        const refreshToken = req.cookies.refreshToken;
        if(refreshToken)
        {
            const user = await User.findOne({refreshToken})
            if(user)
            {
                user.refreshToken = undefined;
                await user.save();

            }
        }

        
            res.clearCookie("accessToken");
            res.clearCookie("refreshToken");

            res.status(200).json({
                message:"Logout successful"
            })
        
    }
    catch(error: any)
    {
        console.log(error)
        res.status(500).json({
            message:"Server error"
        })
    }
}

export const refreshToken = async(req: Request, res: Response)=>
{
    try
    {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken)
        {
            return res.status(401).json({
                message:"no refresh token provided"
                
            })
        }
            const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN || "") as any;
            const user = await User.findById(decoded.userId);
            if(!user || user.refreshToken !== refreshToken)
            {
                return res.status(401).json({
                    message:"invalid refresh token"
                })
            }
            const newAccessToken = jwt.sign({
                userId: user._id,
                role:user.role
            },
            process.env.JWT_SECRET || "",
            {
                expiresIn:"15m"
            }
        )
        res.cookie(
            "accessToken",
            newAccessToken,
            {
                httpOnly:true,
                secure:false,
                sameSite:"lax",
                maxAge: 15 * 60 * 1000
            }
        );
        res.status(200).json({
            message:"Access token refreshed successfully",
        })


        
       
}
 catch(error: any)
        {  
            if(error.name === "JsonWebTokenError" || error.name === "TokenExpiredError")
            {
                return res.status(401).json({
                    message:"Invalid or expired refresh token"
                })
            }    
            console.log(error)
            res.status(500).json({
                message:"Server error"
            })
    }
}
