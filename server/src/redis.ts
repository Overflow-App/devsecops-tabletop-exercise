import { Redis } from "ioredis";

// One Redis for saved pages, donor logins and every job queue.
export const redis = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
  maxRetriesPerRequest: null, // BullMQ needs this
});
