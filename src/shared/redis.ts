import Redis from "ioredis";
import { env } from "../config/env.config";

const redisUrl = env.REDIS_URL || "redis://localhost:6379";
const useTls = redisUrl.startsWith("rediss://");

const redis = new Redis(redisUrl, {
  lazyConnect: true,
  enableReadyCheck: !useTls,
  ...(useTls ? { tls: {} } : {}),
  retryStrategy(times) {
    if (times > 5) {
      return null;
    }
    return Math.min(times * 200, 2000);
  },
});

redis.on("connect", () => console.log("Redis successfully connected"));
redis.on("error", (err) => console.error("Redis error:", err));

export default redis;
