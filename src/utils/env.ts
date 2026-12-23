import dotenv from "dotenv";
import { number } from "yup";

dotenv.config();

export const DATABASE_URL: string = process.env.DATABASE_URL || "";
export const SCREET: string = process.env.SCREET || "";
export const EMAILSMTPSECURE: boolean = Boolean(process.env.EMAIL_SMTP_SECURE) || false;
export const EMAILSMTPPASS: string = process.env.EMAIL_SMTP_PASS || "";
export const EMAILSMTPUSER: string = process.env.EMAIL_SMTP_USER || "";
export const EMAILSMTPPORT: number = Number(process.env.EMAIL_SMTP_PORT) || 465;
export const EMAILSMTPHOST: string = process.env.EMAIL_SMTP_HOST || "";
export const EMAILSMTOPSERVICENAME: string = process.env.EMAIL_SMTP_SERVICE_NAME || "";
export const CLIENTHOST: string = process.env.CLIENT_HOST || "http://localhost:3000";
