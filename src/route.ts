import { z } from "@hono/zod-openapi";
import { Hono } from "hono";
import { describeRoute, resolver, validator } from "hono-openapi";

let route = new Hono();

const inputSchema = z.object({
    topicName: z
        .string()
        .min(1)
        .max(100)
        .describe(
            "Topic name to be subscribed. Keep in mind that topic names starting with `internal_` are reserved.",
        )
        .regex(/^(?!internal_).*$/, {
            message: "Topic name cannot start with 'internal_'",
        }),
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
        return c.json({ hello: query.topicName });
    },
);

export default route;
