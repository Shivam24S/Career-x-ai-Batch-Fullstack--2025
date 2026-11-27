import express from "express";

import passport from "../config/passport.js";

const router = express.Router();

router.get("/login", (req, res, next) => {
  res.render("login");
});

router.get(
  "/google/login",
  passport.scope(["email", "profile"]),
  (req, res, next) => {},
);

export default router;
