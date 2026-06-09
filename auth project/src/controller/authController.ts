import jwt from 'jsonwebtoken';
import { accessCookieOptions, refreshCookieOptions } from '../utils/cookieHelper.js';
import { generateTokens } from '../utils/generateTokens.js';
import type { Request, Response } from 'express';

export const googleLogin = async (req: any, res: Response)=>
{
       console.log("GOOGLE CALLBACK HIT");
        console.log(req.user);
    try{
         console.log("BEFORE TOKEN");
         
const {accessToken, refreshToken} = generateTokens(req.user);

       
console.log("AFTER ACCESS TOKEN");

   
         console.log("AFTER REFRESH TOKEN");
                  
        req.user.refreshToken = refreshToken;
   
  
    await req.user.save();
  console.log("AFTER SAVE");
    res.cookie("accessToken", accessToken, 
        accessCookieOptions
   )
    res.cookie("refreshToken", refreshToken, 
        refreshCookieOptions
     )
    console.log("BEFORE REDIRECT");
    res.redirect("http://localhost:5173/profile");


    }
    catch(error: any)
    {
        console.log(error)
        res.status(500).json({
            message:"Server error"
        })
    }
}
