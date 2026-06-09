import type { Response } from "express";

export const getProfile =  async (req: any, res: Response)=>
{
     try 
     {
        res.status(200).json({
            data:{
                user: req.user
            },
            message :"profile fetched successfully"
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