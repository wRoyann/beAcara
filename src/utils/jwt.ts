import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { IUser } from "../models/userModel";
import { SCREET } from "./env";

export interface IUserToken extends Omit<
    IUser,
    "password" | "activationCode" | "isActive" | "profilePicture" | "email" | "fullName" | "userName"
> {
    id?: mongoose.Types.ObjectId;
}

export const generateToken = (user: IUserToken): string => {
    const token = jwt.sign(user, SCREET, { expiresIn: "1h" });
    return token;
};

export const getUserData = (token: string) => {
    const userData = jwt.verify(token, SCREET) as IUserToken;
    return userData;
};
