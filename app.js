import express from "express";

import foodRoutes from "./routes/foodRoutes.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";

const app = express();

app.use(express.json());

app.use("/foods", foodRoutes);


app.use(errorHandler);

export default app;