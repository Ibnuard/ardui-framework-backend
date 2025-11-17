import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import type MessageResponse from "./interfaces/message-response.js";

import api from "./api/index.js";
import { initSequelizewithDatabase } from "./services/sequelize.js";
import { middlewares } from "./services/index.js";

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(express.json());

// Init Sequelize
initSequelizewithDatabase();

app.get<object, MessageResponse>("/", (req, res) => {
  res.json({
    message: "ArdUI Framework v1.0.0🦄",
  });
});

app.use("/api/v1", api);

app.use(middlewares.notFound);
app.use(middlewares.errorHandler);

export default app;
