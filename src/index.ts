import { Scalar } from "@scalar/hono-api-reference";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { requestId } from "hono/request-id";
import { openAPIRouteHandler } from "hono-openapi";
import helloRoute from "./route";
import scheduled from "./cron";

export type Bindings = {
    // You can write your own bindings or env secret here.
    FCM_PROJECT_ID: string;

    /**
     * Chance (0-100) to run the random 10-minutely cron job, in percent.
     * @default 10
     */
    RANDOM_10_MINUTELY_CHANCE?: number;
    TZ?: string;

    [key: string]: unknown;
};

let app = new Hono<{ Bindings: Bindings }>();
app = app.use(
    requestId(),
    cors({
        origin: (origin, _ctx) => {
            // All origins are allowed in this example
            if (import.meta.env.DEV) return origin;
            else
                throw new Error(
                    "CORS is too permissive for production. Please restrict the origin.",
                );
        },
        credentials: true,
    }),
);

app = app.route("/hello", helloRoute);
app = app.get(
    "/openapi.json",
    openAPIRouteHandler(app, {
        includeEmptyPaths: true,
        documentation: {
            info: {
                title: "Hono",
                version: "1.0.0",
                description: "API for greeting users",
            },
        },
        exclude: ["/openapi.json", "/docs"],
    }),
);
app = app.get("/docs", Scalar({ url: "/openapi.json" }));

export default {
    fetch: app.fetch,
    scheduled,
};
