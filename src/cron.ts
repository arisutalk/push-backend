import type { Bindings } from ".";
import { FCMClient } from "./fcm";
type TemporalType = typeof import("temporal-polyfill").Temporal;
const Temporal: TemporalType =
    (globalThis as { Temporal?: TemporalType })?.Temporal ??
    (await import("temporal-polyfill").then((i) => i.Temporal));

let client: FCMClient | null = null;
function ensureClient(env: Bindings): FCMClient {
    if (client === null) {
        client = new FCMClient(env.FCM_PROJECT_ID);
    }
    return client;
}
export default async function scheduled(
    controller: ScheduledController,
    env: Bindings,
    ctx: ExecutionContext,
) {
    const cronTimeContext = getThisCronTimeContext(env);
    if (cronTimeContext === null) {
        console.log("Not a valid cron time. Skipping.");
        return;
    }
    const client = ensureClient(env);
    await client.publishToTopic({
        topic: cronTimeContext,
        body: "just a cron notification",
        title: "just a cron",
    });
}

// biome-ignore lint/suspicious/noConstEnum: Inline is intended
const enum CronTimeContextKey {
    /**
     * At every 5 minutes (e.g., 00:00, 00:05, 00:10, ...)
     */
    HALF_HOURLY = "cron/half-hourly",
    /**
     * At every hour (e.g., 01:00, 02:00, ...)
     */
    HOURLY = "cron/hourly",
    /**
     * At 00:00
     */
    DAILY = "cron/daily",
    /**
     * At every 10 minutes, but random chance with env.RANDOM_10_MINUTELY_CHANCE
     */
    RANDOM_10_MINUTELY = "cron/random-10-minutely",
}
/**
 * Get the cron time context key for the current scheduled event.
 * This ignores 3-minute error margin
 * @return The cron time context key.
 * @return null if the current event isn't valid cron time.
 */
function getThisCronTimeContext(env: Bindings): CronTimeContextKey | null {
    function equalsWithMargin(a: number, b: number): boolean {
        if (Math.abs(a - b) <= margin) return true;
        if (Math.abs(a - b + 60) <= margin) return true;
        if (Math.abs(a - b - 60) <= margin) return true;
        return false;
    }

    const margin = 3;
    const now = Temporal.Now.zonedDateTimeISO(env.TZ);
    if (equalsWithMargin(now.hour, 0)) {
        return CronTimeContextKey.DAILY;
    }
    if (equalsWithMargin(now.minute, 0)) {
        return CronTimeContextKey.HOURLY;
    }
    if (equalsWithMargin(now.minute, 30)) {
        return CronTimeContextKey.HALF_HOURLY;
    }
    const chance = env.RANDOM_10_MINUTELY_CHANCE ?? 10;
    if (Math.random() * 100 < chance) {
        return CronTimeContextKey.RANDOM_10_MINUTELY;
    }
    return null;
}
