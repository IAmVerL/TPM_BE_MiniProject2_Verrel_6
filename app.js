import express from "express";
import cors from "cors";
import { fileURLToPath } from "node:url";
import { origins } from "./src/config/app.config.js";
import router from "./src/routes/index.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";

const app = express();
app.use("/api", cors({ origin: origins }), express.json({ limit: "32kb" }), router);
app.use(express.static(fileURLToPath(new URL("./public/", import.meta.url))));
app.use((req, res) => res.status(404).json({ message: "Rute tidak ditemukan." }));
app.use(errorHandler);
export default app;
