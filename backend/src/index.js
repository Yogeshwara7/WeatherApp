import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import router from "./routes/weatherRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", router);

app.use(errorHandler);

const start = async () => {
  await connectDatabase("mongodb+srv://yogeshwara567:123456789Yb@cluster0.d8wigfw.mongodb.net/weatherapp?retryWrites=true&w=majority&appName=Cluster0");
  app.listen(Number(env.PORT), () => {
    console.log(`[server] http://localhost:${env.PORT}`);
  });
};

start();
