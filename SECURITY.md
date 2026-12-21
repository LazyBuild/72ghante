# Security

## Reporting a problem

If you find a security problem, such as a way to get harmful text or links onto the website, or something in the agent instructions that could trick a person into giving away a password, OTP or account number, please tell us privately.

Use **Report a vulnerability** on this repository's Security tab. Please don't open a public issue for it.

We'll reply within 7 days and tell you what we'll do.

## What we protect

- **The text people read.** Every change is checked (`scripts/check.mjs`) and reviewed before merge. Links, web addresses, email addresses and code are not allowed in content files.
- **The agent instructions.** They must never ask anyone for a password, PIN, OTP, full card number, full Aadhaar number or full account number. A change that weakens this is treated as a security problem.
- **The website.** Merging here does not change the website. A pull request is opened on the site's own repository and a maintainer reviews it before anything goes live.
- **Workflows.** Workflows that use secrets run only on `main` after a merge, never on pull requests from forks.
