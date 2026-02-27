import mongoose from "mongoose";

import app from "./app.js";

const PORT = 5000;
const MONGO_URL = "mongodb://127.0.0.1:27017/restaurantDB";


mongoose.connect(MONGO_URL)
    .then(() => {
        console.log("MongoDB ulandi");

        
        app.listen(PORT, () => {
            console.log(`Server ${PORT} portda ishlayapti`);
        });

    })
    .catch((err) => {
        console.error("MongoDB ulanish xatosi:", err);
    });