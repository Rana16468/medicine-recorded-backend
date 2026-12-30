import express, { Application, Request, Response } from "express";
import cors from "cors";
import config from "./app/config";
import router from "./app/routes";

import globalErrorHandler from "./app/middlewares/globalErrorHandler";
import notFound from "./app/middlewares/notFound";
import cookieParser from "cookie-parser";
import cron from "node-cron";

const app: Application = express();

app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    const configuredOrigins = new Set([
      "http://localhost:8080",
      "http://localhost:5173",
      "http://localhost:3000",
      "http://localhost:3001",
      "https://medicine-scanner-black.vercel.app"
      
    ].filter((value): value is string => Boolean(value)));
    const isPublicPrescription =
      req.originalUrl.startsWith(
        "/api/v1/prescription/public-token-qr/",
      );
    const allowed =
      !origin || isPublicPrescription || configuredOrigins.has(origin);

    callback(null, {
      origin: allowed,
      credentials: true,
    });
  }),
);

app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());

app.use("/api/v1", router);

app.get("/", (req: Request, res: Response) => {
  res.send(`Server Running on port ${config.port}`);
});

app.use(globalErrorHandler);

app.use(notFound);

export default app;

//docker build command
/* 
1. docker-compose down
2. docker-compose up --build -d
3. docker-compose logs -f backend
*/

// radis

/* docker stop ts_express_redis
docker start ts_express_redis */

// radis run docker run -d --name ts_express_redis -p 6379:6379 redis:7-alpine
