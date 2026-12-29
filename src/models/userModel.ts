import mongoose from "mongoose";
import { encrypt } from "../utils/encryption";
import { renderMailHTML, sendEmail } from "../utils/mail/mail";
import { CLIENTHOST, EMAILSMTPUSER } from "../utils/env";

export interface IUser {
    fullName: string;
    userName: string;
    email: string;
    password: string;
    role: string;
    profilePicture: string;
    isActive: boolean;
    activationCode: string;
    createdAt?: string;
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
            minlength: 8,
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
    user.activationCode = encrypt(user.id);
    next();
});

userSchema.post("save", async function (doc, next) {
    const user = doc;

    const contentMail = await renderMailHTML("registration-success.ejs", {
        userName: user.userName,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
        activationLink: `${CLIENTHOST}/auth/activation?code=${user.activationCode}`,
    });

    await sendEmail({
        from: EMAILSMTPUSER,
        to: user.email,
        subject: "Activasi akun anda",
        html: contentMail,
    });

    next();
});

userSchema.methods.toJSON = function () {
    const user = this.toObject();
    delete user.password;
    delete user.activationCode;
    return user;
};

const UserModel = mongoose.model("User", userSchema);
export default UserModel;
