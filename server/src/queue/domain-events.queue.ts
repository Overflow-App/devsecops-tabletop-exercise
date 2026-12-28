import { Queue } from "bullmq";
import { redis } from "../redis.ts";

// Every new or imported gift adds one job. A worker saves it as an event.
export const domainEvents = new Queue("domain_events", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    // Keep finished jobs for 1 hour, so Redis doesn't fill up.
    removeOnComplete: { age: 60 * 60 },
  },
});
