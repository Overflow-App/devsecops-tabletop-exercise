import { Queue } from "bullmq";
import { redis } from "../redis.ts";

// Each gift made in donor flow adds one job. It waits here until a worker
// emails the receipt.
export const receipts = new Queue("receipts", {
  connection: redis,
  defaultJobOptions: {
    attempts: 5,
    removeOnComplete: { age: 4 * 60 * 60 },
  },
});
