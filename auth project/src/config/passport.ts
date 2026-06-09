import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.js"

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            callbackURL: "http://localhost:3000/api/auth/google/callback",
           

         
        },

        async (
            accessToken: string,
            refreshToken: string,
            profile: any,
            done: any
        )=>
        {
            try
            {
                console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);
                console.log("GOOGLE_CLIENT_SECRET:", process.env.GOOGLE_CLIENT_SECRET);
                //  console.log(profile);

                // return done(null, profile);

                let user = await User.findOne({
                   email: profile.emails?.[0]?.value
                });
                if(!user)
                {
                    user = await User.create({
                        name: profile.displayName,
                        email: profile.emails?.[0]?.value,
                        password: "GOOGLE_AUTH"
                    })
                }
                return done(null, user);


            } catch(err: any)
            {
                return done(err, null);
            }
        }
    )
)