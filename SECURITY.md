# Security Policy

## Reporting a vulnerability

Please report suspected vulnerabilities privately through GitHub Security Advisories:

https://github.com/Abubakar2k13/lab-dreamer-2.0/security/advisories/new

Do not publicly disclose vulnerabilities before they have been reviewed.

Include:

- Affected file or feature
- Reproduction steps
- Impact assessment
- Suggested remediation, if known

## Secret handling

- Never commit `.env`, private keys, service-role keys, OAuth client secrets, deployment tokens, or passwords.
- Frontend Supabase values must be publishable/browser-safe keys only.
- Service-role and server-only credentials must remain outside the repository.
- If a secret is exposed, revoke or rotate it immediately, then remove it from Git history.
