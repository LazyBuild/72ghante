# How decisions are made

## Who decides

| Role | Who | What they do |
| --- | --- | --- |
| Maintainer | @ajaysolleti | Approves every merge here and every change that reaches the website |
| Language reviewer | Named per language as people join | Reads translations in their language before they're merged |

Every file is owned by a maintainer in `.github/CODEOWNERS`, so GitHub asks a maintainer to review every pull request.

## Rules for a change

1. **Every change is a pull request.** Nobody pushes straight to `main`.
2. **The check must pass.** `scripts/check.mjs` runs on every pull request.
3. **Facts need a source.** A change to a number, rule, helpline or step links the official page that says so, in the pull request.
4. **Translations need two speakers.** The person who translated and a second person who speaks the language. Until there are two, the pull request keeps the `needs-second-reader` label and waits.
5. **Agent instructions get extra care.** They must never ask for a password, PIN, OTP or full card, Aadhaar or account number.
6. **One pull request, one merge commit.** Pull requests are squashed, so each change on `main` has one commit that links back to its discussion.

## Reviews by bots

- **GitHub Copilot** reviews pull requests using `.github/copilot-instructions.md`. Its review is advice for the maintainer. It never counts as the approval a merge needs.
- **Dependabot** checks every week for newer versions of the actions our workflows use. Its pull requests merge automatically once the check passes. No other pull request merges automatically.

## How a change reaches the website

1. A pull request here is reviewed and merged.
2. A workflow opens a pull request on the website's repository with the new text.
3. A maintainer reviews that one. The website changes only when it is merged.

## Keeping a record

- Each pull request says what changed, which keys, and why.
- `CHANGELOG.md` lists what changed in the text people read, by date.
- `docs/SOURCES.md` lists where each part of the checklist comes from.
