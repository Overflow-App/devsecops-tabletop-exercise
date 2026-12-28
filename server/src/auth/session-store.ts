import type { Redis } from "ioredis";

export interface Session {
  donorId: string;
  createdAt: string;
}

const ONE_DAY = 24 * 60 * 60;

/** Keeps donors logged in. Used by POST /donor/login. */
export class SessionStore {
  private readonly redis: Redis;

  constructor(redis: Redis) {
    this.redis = redis;
  }

  /** Returns null when the donor has to log in again. */
  async get(id: string): Promise<Session | null> {
    const saved = await this.redis.get(`session:${id}`);
    return saved ? (JSON.parse(saved) as Session) : null;
  }

  async set(id: string, session: Session): Promise<void> {
    const value = JSON.stringify(session);

    await this.redis.set(`session:${id}`, value, "EX", ONE_DAY);
  }
}
