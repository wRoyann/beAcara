import { Request, Response, NextFunction } from "express";
import { getUserData, IUserToken } from "../utils/jwt";

export interface IReqUser extends Request {
    user?: IUserToken;
}

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authorizationHeader = req.headers?.authorization;

    if (!authorizationHeader) {
        return res.status(401).json({ message: "Unauthorized", data: null });
    }

    const [prefix, token] = authorizationHeader.split(" ");
    if (!(prefix === "Bearer" && token)) {
        return res.status(401).json({ message: "Invalid token", data: null });
    }
    const user = getUserData(token);
    if (!user) {
        return res.status(401).json({ message: "Invalid token", data: null });
    }

    (req as IReqUser).user = user;
    next();
};
export default authMiddleware;
