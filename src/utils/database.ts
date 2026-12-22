import mongoose from "mongoose";
import { DATABASE_URL } from "./env";

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DATABASE_URL, {
            dbName: "beAcara",
        });

        return Promise.resolve("Connected to the database successfully");
    } catch (error) {
        return Promise.reject(error);
    }
};
export default connectToDatabase;
