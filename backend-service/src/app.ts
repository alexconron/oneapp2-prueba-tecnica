import express from "express";
import responseRoutes from "./routes/response.routes";

const app = express();
app.use(express.json());
app.use("/api", responseRoutes);

export default app;
