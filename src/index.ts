import express from "express";
import router from "./routes/api";
import bodyParser from "body-parser";
import connectToDatabase from "./utils/database";
import docs from "./docs/route";
import cors from "cors";

async function init() {
    try {
        const result = await connectToDatabase();
        console.log("databse status: ", result);

        const app = express();
        const PORT = 3000;

        app.use(cors());
        app.use(bodyParser.json());
        // app.use(bodyParser.urlencoded({ extended: true }));

        app.use("/api", router);
        docs(app);

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
}

init();
