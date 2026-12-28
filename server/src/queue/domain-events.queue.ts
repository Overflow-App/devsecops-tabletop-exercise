import { Queue } from "bullmq";
import { redis } from "../redis.ts";

// Every new or imported gift adds one job. A worker saves it as an event.
export const domainEvents = new Queue("domain_events", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    // Keep finished jobs for 4 hours, so we can debug them.
    removeOnComplete: { age: 4 * 60 * 60 },
  },
});
