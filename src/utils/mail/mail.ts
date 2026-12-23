import nodemailer from "nodemailer";
import {
    EMAILSMTOPSERVICENAME,
    EMAILSMTPHOST,
    EMAILSMTPPASS,
    EMAILSMTPPORT,
    EMAILSMTPSECURE,
    EMAILSMTPUSER,
} from "../env";
import ejs from "ejs";
import path from "path";
import { string } from "yup";

const transporter = nodemailer.createTransport({
    service: EMAILSMTOPSERVICENAME,
    host: EMAILSMTPHOST,
    port: EMAILSMTPPORT,
    secure: EMAILSMTPSECURE,
    auth: {
        user: EMAILSMTPUSER,
        pass: EMAILSMTPPASS,
    },
    requireTLS: true,
});

export interface ISendEmail {
    to: string;
    subject: string;
    html: string;
    from: string;
}

export const sendEmail = async ({ from, to, subject, html }: ISendEmail) => {
    const result = await transporter.sendMail({
        from,
        to,
        subject,
        html,
    });

    return result;
};

export const renderMailHTML = async (tempelate: string, data: any): Promise<string> => {
    const content = await ejs.renderFile(path.join(__dirname, `tempelates/${tempelate}`), data);
    return content as string;
};
