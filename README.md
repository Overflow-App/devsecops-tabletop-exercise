# DevSecOps tabletop exercise

A small example based on our donor flow, for us to review together during the
interview. It isn't our production code, and you don't need to run it.

| Path | What it is |
| --- | --- |
| `server/src/cache/page-cache.ts` | Saves giving pages in Redis so they load quickly |
| `server/src/auth/session-store.ts` | Saves donor logins in Redis |
| `server/src/queue/` | Background job queues, which use the same Redis |
| `infra/redis.tf` | The Terraform for that Redis |

You can open any docs you like, or ask us what a setting does. Please don't
use AI tools.
