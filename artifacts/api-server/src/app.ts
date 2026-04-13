import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import ordersRouter from "./routes/orders";
<<<<<<< HEAD
import adminRoutes from "./routes/admin";
=======

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0


const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", ordersRouter);  
<<<<<<< HEAD
app.use("/api", adminRoutes);
=======

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
app.use("/api", router);

export default app;
