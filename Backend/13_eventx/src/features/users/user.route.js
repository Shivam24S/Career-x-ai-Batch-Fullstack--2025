import userController from "./user.controller.js";
import express from "express";

const UserRoute = express.Router();

UserRoute.post("/register",userController.registerUser);


export default UserRoute;
