import express from "express";
import router from "./routes/api";
import bodyParser from "body-parser";
import connectToDatabase from "./utils/database";

async function init() {
    try {
        const result = await connectToDatabase();
        console.log("databse status: ", result);

        const app = express();
        const PORT = 3000;

        app.use(bodyParser.json());
        // app.use(bodyParser.urlencoded({ extended: true }));

        app.get("/", (req, res) => {
            res.status(200).json({ message: "Welcome to the API", data: null });
        });
        app.use("/api", router);

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
}

init();
