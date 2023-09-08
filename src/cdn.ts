import express from "express";
import fs from "fs";
import * as Sentry from "@sentry/node";

export default async () => {
    const app = express();

    require("dotenv").config();
    const port = 80;

    Sentry.init({
        dsn: process.env.sentry_dsn,
        integrations: [
            new Sentry.Integrations.Http({ tracing: true }),
            new Sentry.Integrations.Express({ app }),
            ...Sentry.autoDiscoverNodePerformanceMonitoringIntegrations()
        ],
        tracesSampleRate: 1.0
    })

    app.use(Sentry.Handlers.requestHandler());
    app.use(Sentry.Handlers.tracingHandler());

    if(!fs.existsSync("uploads")) fs.mkdirSync("uploads");
    app.use(express.static("uploads"));

    app.use(Sentry.Handlers.errorHandler());

    app.listen(port, () => {
        console.log(`[CDN] Listening on Port: ${port}`);
    })
}
