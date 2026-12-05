# Security Policy

## Supported release line

Security fixes should target the current production branch and the latest feature branch intended for deployment. Do not publish a branch until the public-release checklist below has been completed.

## Reporting a security issue

Do not open a public issue containing credentials, personal data, exploit details, or private configuration. Contact the project owner through the repository's private contact channel and include the affected route or file, impact, reproduction steps, and a safe way to follow up. Rotate any exposed credential immediately through its provider before sharing details.

## Secret-handling rules

- Never commit `.env`, `.env.local`, service-role keys, private keys, access tokens, OAuth client secrets, database passwords, or provider credentials.
- Browser-facing `VITE_*` values must be limited to values explicitly designed to be public, such as a Supabase URL and publishable/anon key. Supabase Row Level Security must enforce access control independently of the browser key.
- Store server-only values such as `SUPABASE_SERVICE_ROLE_KEY`, AI provider keys, and payment or deployment tokens in Supabase, Vercel, or GitHub Actions secrets.
- If a secret is ever committed, revoke or rotate it first. Removing the file in a later commit is not enough because Git history preserves old content.

## Public-release checklist

Before changing repository visibility to public:

1. Scan every reachable branch and tag, not only the default branch, for credentials and private data.
2. Confirm `.env` files are absent from every branch tip and decide whether old history containing them must be rewritten.
3. Review Supabase RLS policies, Edge Function authentication, OAuth redirect URLs, and production environment variables.
4. Run `npm audit` and review all high or critical runtime findings before launch.
5. Verify that build logs, source maps, generated artifacts, test fixtures, and screenshots do not contain private values.
6. Confirm that the public README and policies do not contain internal deployment URLs, private support links, or secret configuration.

This file is operational guidance, not a guarantee that the application is secure or legal advice.
