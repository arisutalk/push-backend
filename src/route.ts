import { z } from "@hono/zod-openapi";
import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";

let route = new Hono();

const inputSchema = z.object({
    token: z
        .string()
        .min(1)
        .max(100)
        .describe("FCM token of the device to which the message is sent."),
    later: z
        .number()
        .min(0)
        .max(60 * 60)
        .describe(
            "Delay time in seconds." +
                "To send after a hour or more, use 30 minutes cron job.",
        ),
    ttl: z
        .number()
        .min(60)
        .max(60 * 60 * 24)
        .default(60 * 60)
        .describe(
            "Time to live in seconds. If the message is not delivered" +
                " within this time, it will be discarded.",
        ),
});
const outputSchema = z.object({
    hello: z.string(),
});

route = route.post(
    "/",
    describeRoute({
        responses: {
            200: {
                description: "Successful Response",
                content: {
                    "application/json": { schema: resolver(outputSchema) },
                },
            },
        },
    }),
    validator("json", inputSchema),
    (c) => {
        const query = c.req.valid("json");

        return c.json({ hello: query.token });
    },
);

export default route;
