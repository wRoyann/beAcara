import crypto from "crypto";
import { SCREET } from "./env";

export const encrypt = (password: string): string => {
    const encryptionkey = crypto.pbkdf2Sync(password, SCREET, 1000, 64, "sha512").toString("hex");
    return encryptionkey;
};
