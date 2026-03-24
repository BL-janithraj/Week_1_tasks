import { Router } from "express";
import {createUser, deleteUserDatas,getAllUserDetails, getUserDetails, updateUser} from "../Controller/UserController";
const userRouter =  Router();
userRouter.post("/create", createUser);
userRouter.put("/update/:id", updateUser);
userRouter.get("/get/:id", getUserDetails);
userRouter.get("/get-list", getAllUserDetails);
userRouter.delete("/delete/:id", deleteUserDatas);

export default userRouter;