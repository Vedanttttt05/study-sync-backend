import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import { app } from "./app.js";

import connectDB from "./db/connection.js";
const PORT = process.env.PORT || 8000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
     
    app.on("error", (err) => {
        console.error("Server error", err);
    });
}).catch((err) => {
    console.error("Failed to connect to the database", err);
});





