# Privacy and Sanitization Notes

This public repo was prepared to show product and engineering quality without exposing private implementation details.

## Excluded

- API keys, Supabase anon keys, service-role keys, JWTs, auth configuration, and backend URLs.
- Real user records, emails, IDs, workout logs, account metadata, or analytics.
- Production database migrations and row-level security policy details.
- Private prompt text, proprietary notebook internals, and deployment configuration.
- Production React Native screens and app state management.

## Included

- Small synthetic exercise catalog.
- Deterministic routine-generation sample.
- Simplified progression projection sample.
- Synthetic user inputs and outputs.
- Architecture notes explaining the product at a safe level.

## Before Publishing

Run:

```bash
npm run check:secrets
```

Then manually inspect the repository for accidental private strings before pushing publicly.
