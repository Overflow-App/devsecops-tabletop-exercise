import type { Redis } from "ioredis";

export interface GivingOptions {
  churchId: string;
  funds: string[];
  paymentMethods: string[];
  suggestedAmounts: number[];
}

type LoadOptions = (slug: string) => Promise<GivingOptions>;

const TEN_MINUTES = 10 * 60;

/** Saves giving pages in Redis, so we don't ask MongoDB on every visit. */
export class PageCache {
  private readonly redis: Redis;
  private readonly load: LoadOptions;

  constructor(redis: Redis, load: LoadOptions) {
    this.redis = redis;
    this.load = load;
  }

  /** Used by GET /giving-pages/:slug/options. */
  async get(slug: string): Promise<GivingOptions> {
    const saved = await this.redis.get(this.key(slug));
    if (saved) {
      return JSON.parse(saved) as GivingOptions;
    }

    const options = await this.load(slug);
    await this.set(slug, options);
    return options;
  }

  private key(slug: string): string {
    return `giving-page:${slug}`;
  }

  private async set(slug: string, options: GivingOptions): Promise<void> {
    await this.redis.set(this.key(slug), JSON.stringify(options), "EX", TEN_MINUTES);
  }
}
