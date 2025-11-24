/**
 * Caches the result of an async producer function for a specified TTL (time to live).
 * If the cached item is requested within the buffer time before expiry,
 * it will be refreshed by calling the producer again.
 * @param producer - An async function that produces the item to be cached.
 * @param ttlMs - Time to live in milliseconds.
 * @param bufferMs - Buffer time in milliseconds before expiry to trigger a refresh.
 * @returns A function that returns the cached item, refreshing it as needed.
 */
export function withTTL<T>(
    producer: () => Promise<T>,
    ttlMs: number,
    bufferMs: number = 0,
) {
    let cache: T | null = null;
    let expiry = 0; // 토큰이 실제로 죽는 절대 시간
    let pendingPromise: Promise<T> | null = null;

    return async (): Promise<T> => {
        const now = Date.now();

        if (cache && now < expiry - bufferMs) {
            return cache;
        }

        // If there's an ongoing refresh, wait for it
        if (pendingPromise) {
            return pendingPromise;
        }

        // refresh the item
        pendingPromise = producer()
            .then((result) => {
                cache = result;
                // Set the new expiry time
                expiry = Date.now() + ttlMs;
                return result;
            })
            .finally(() => {
                // Clear the pending promise once done
                pendingPromise = null;
            });

        return pendingPromise;
    };
}
