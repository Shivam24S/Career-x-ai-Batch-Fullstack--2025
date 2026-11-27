import passport from "passport";

import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "../model/userModel.js";

dotenv.config({ path: "./.env" });

passport.use(
  new googlePassport.Strategy(
    {
      clientID: process.env.G_CLIENT_ID,
      clientSecret: process.env.G_CLIENT_SECRET,
      callbackURL: process.env.G_CALLBACK_URL,
    },
    async function (accessToken, refreshToken, profile, cb) {
      try {
        const alreadyUser = await User.findOne({ google_id: profile.id });

        if (!alreadyUser) {
          const newUser = User.create({
            name: profile.displayName,
            email: profile.email[0]?.value,
            google_id: profile.id,
          });

          cb(null, newUser);
        }

        cb(null, alreadyUser);
      } catch (error) {
        console.log(error.message);
      }
    },
  ),
);

export default passport;
