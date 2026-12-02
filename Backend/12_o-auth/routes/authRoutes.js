import express from "express";

import passport from "passport";

const router = express.Router();

router.get("/login", (req, res, next) => {
  res.render("login");
});

router.get(
  "/google/login",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/profile");
  },
);

export default router;
