import { Request, Response } from "express";
import * as Yup from "yup";
import UserModel from "../models/userModel";
import { encrypt } from "../utils/encryption";
import { generateToken } from "../utils/jwt";
import { IReqUser } from "../middlewares/authMiddleware";

type TRegister = {
    fullName: string;
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
};

type TLogin = {
    indetifier: string;
    password: string;
};

const registerValidationSchema = Yup.object({
    fullName: Yup.string().required(),
    userName: Yup.string().required(),
    email: Yup.string().email().required(),
    password: Yup.string()
        .min(8, "Password must be at least 8 character")
        .test("at-least-one-uppercase-letter", "Contains as least one uppercase leter", (value) => {
            if (!value) return false;
            const regex = /^(?=.*[A-Z])/;
            return regex.test(value);
        })
        .test("at-least-one-number", "Contains as least one uppercase leter", (value) => {
            if (!value) return false;
            const regex = /^(?=.*\d)/;
            return regex.test(value);
        })
        .required(),
    confirmPassword: Yup.string()
        .required()
        .oneOf([Yup.ref("password"), ""], "Passwords must match"),
});

export default {
    async register(req: Request, res: Response) {
        /**
         #swagger.tags = ['Auth']
         #swagger.requestBody = {
            required: true,
            schema: {$ref: "#/components/schemas/RegisterRequest"}
         */
        const { fullName, userName, email, password, confirmPassword } = req.body as TRegister;

        try {
            await registerValidationSchema.validate({
                fullName,
                userName,
                email,
                password,
                confirmPassword,
            });

            const result = await UserModel.create({
                fullName,
                userName,
                email,
                password,
            });
            res.status(200).json({ message: "Registration successful", data: result });
        } catch (error) {
            const err = error as unknown as Error;
            res.status(400).json({ message: err.message, data: null });
        }
    },
    async login(req: Request, res: Response) {
        /**
         #swagger.tags = ['Auth']
         #swagger.requestBody = {
            required: true,
            schema: {$ref: "#/components/schemas/LoginRequest"}
         */
        try {
            const { indetifier, password } = req.body as TLogin;

            const userByIdentifier = await UserModel.findOne({
                $or: [
                    {
                        email: indetifier,
                    },
                    {
                        userName: indetifier,
                    },
                ],
                isActive: true,
            });
            if (!userByIdentifier) {
                return res.status(404).json({ message: "User not found", data: null });
            }
            const validatePassword: boolean = encrypt(password) === userByIdentifier.password;

            if (!validatePassword) {
                return res.status(401).json({ message: "Invalid password", data: null });
            }

            const token = generateToken({
                id: userByIdentifier._id,
                role: userByIdentifier.role,
            });

            res.status(200).json({ message: "Login successful", data: token });
        } catch (error) {
            const err = error as unknown as Error;
            res.status(400).json({ message: err.message, data: null });
        }
    },
    async me(req: IReqUser, res: Response) {
        /**
         #swagger.tags = ['Auth']
         #swagger.security = [{
            "bearerAuth": []
         }]
         */
        try {
            const userId = req.user?.id;
            const result = await UserModel.findById(userId);

            res.status(200).json({ message: "User data retrieved successfully", data: result });
        } catch (error) {}
    },
    async activation(req: Request, res: Response) {
        /**
         #swagger.tags = ['Auth']
         #swagger.requestBody = [
         required: true,
         schema: {$ref: '#/components/schemas/ActivationRequest'}]
         */
        try {
            const { code } = req.query as { code: string };
            const user = await UserModel.findOneAndUpdate(
                {
                    activationCode: code,
                },
                {
                    isActive: true,
                },
                {
                    new: true,
                },
            );

            console.log(code);

            if (!user) {
                return res.status(404).json({
                    message: "Invalid or already used activation code",
                    data: null,
                });
            }

            res.status(200).json({
                message: "user successfully actived!",
                data: user,
            });
        } catch (error) {
            const err = error as unknown as Error;
            res.status(400).json({ message: err.message, data: null });
        }
    },
};
