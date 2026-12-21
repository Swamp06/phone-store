import { Router } from "express";
import authController from "../controllers/authController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";


const userRouter = Router()

userRouter.post("/register" , authController.register)
userRouter.post("/login", authController.login )
userRouter.get("/me" , auth.authUser , authController.getMe)
userRouter.patch("/updateuser/:id" , auth.authUser , authController.updateUser)
userRouter.delete("/deleteuser/:id" , auth.authUser , admin.checkAdmin, authController.deleteUser)

export default userRouter

