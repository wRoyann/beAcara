import mongoose from "mongoose";
import { encrypt } from "../utils/encryption";

export interface IUser {
    fullName: string;
    userName: string;
    email: string;
    password: string;
    role: string;
    profilePicture: string;
    isActive: boolean;
    activationCode: string;
}

const userSchema = new mongoose.Schema<IUser>(
    {
        fullName: {
            type: String,
            required: true,
        },
        userName: {
            type: String,
            required: true,
            unique: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
            required: true,
        },
        profilePicture: {
            type: String,
            default: "user.jpg",
        },
        isActive: {
            type: Boolean,
            default: false,
        },
        activationCode: {
            type: String,
        },
    },
    {
        timestamps: true,
    },
);

userSchema.pre("save", function (next) {
    const user = this;
    user.password = encrypt(user.password);
    next();
});

userSchema.methods.toJSON = function () {
    const user = this.toObject();
    delete user.password;
    return user;
};
const UserModel = mongoose.model("User", userSchema);
export default UserModel;
