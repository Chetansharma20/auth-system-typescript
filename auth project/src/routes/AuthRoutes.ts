import express from 'express';
import passport from 'passport';
import { googleLogin } from '../controller/authController.js';


let Authrouter = express.Router();


Authrouter.get(

  "/google",

  passport.authenticate(
    "google",
    {
      scope: ["profile", "email"],
      prompt: 'select_account' // 👈
    }
  )
);

Authrouter.get(

  "/google/callback",

  passport.authenticate(
    "google",
    {
      session: false,
    }
  ),
  
  (req,res,next)=>
  {
     console.log("CALLBACK HIT");
     next();
  },


googleLogin
);
export default Authrouter;