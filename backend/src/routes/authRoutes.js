import { Router } from "express";
import { registerController } from "../controllers/authController.js";

const AuthRoutes = Router();

AuthRoutes.post("/register",registerController);


export default AuthRoutes;