import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import type MessageResponse from "./interfaces/message-response.js";

import routes from "./routes";
import { errorMiddlewares } from "./middlewares/index.js";
import { initSequelizewithDatabase } from "./utils/sequelize.js";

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

// initialize api routes
app.use("/api/v1", routes);

app.use(errorMiddlewares.notFound);
app.use(errorMiddlewares.generalErrorHandler);

export default app;
