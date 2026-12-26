import express from "express";
import { goolgeAuth, logout } from "../Controllers/auth.controller.js";

const authRoute= express.Router();

authRoute.post("/google", goolgeAuth);
authRoute.get("/logout",logout);


export default authRoute;