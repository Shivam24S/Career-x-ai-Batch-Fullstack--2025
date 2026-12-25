import validate from "../../../middleware/validate.js";
import userController from "./user.controller.js";
import express from "express";
import registerSchema from "./user.validation.js";

const UserRoute = express.Router();

UserRoute.post(
  "/register",
  validate(registerSchema),
  userController.registerUser,
);

UserRoute.post("/login", userController.login);

UserRoute.get("/:id", userController.getById);
UserRoute.patch("/:id", userController.updateUser);
UserRoute.delete("/:id", userController.deleteUser);

export default UserRoute;
