# Review instructions for 72 Ghante

72 Ghante is a household preparedness checklist that ordinary Indian families read on lazybuild.xyz/72ghante. Text merged here reaches the website. Review every pull request with that reader in mind: a worried parent on a phone, often reading in their second language.

Your review is advice for the maintainer. It never counts as approval.

## Flag these as blocking

- **Unsafe asks in the agent instructions** (`content/*/agent.md`): any line that asks a person for a password, PIN, OTP, CVV, full card number, full Aadhaar number or full bank account number, or tells them to send any of these to anyone.
- **Links or contact details in content files**: web addresses, email addresses, phone numbers other than public helplines, QR codes, or code of any kind.
- **Changed facts without a source**: a new or changed helpline number, rule, date, amount or legal step, where the pull request doesn't link an official page that says so.
- **Changed emergency numbers**: 112, 1930, 1077, 100, 101, 102 and 108 must stay exactly as they are, in ordinary digits 0-9, in every language.
- **Keys that don't match English**: every `content/<language>/checklist.json` must have exactly the keys of `content/en/checklist.json`, with text values only.
- **Personal details**: names, phone numbers, addresses or ID numbers of real people, in content or in the pull request itself.
- **Fear or pressure**: wording that predicts a specific attack or disaster, urges panic buying, or names a political party, religion, caste or community.
- **Government look-alike**: anything that makes 72 Ghante look official, such as the national emblem, ministry names as authors, or "government approved".

## Comment on these, without blocking

- Sentences longer than about 25 words, or words a parent wouldn't use at home.
- Lines that only fit city homes, when a village or small-town home would need something else.
- Medical, legal or financial lines that read as advice for one person rather than general guidance.
- In workflows: actions not pinned to a version, permissions wider than the job needs, or secrets used in a workflow that runs on pull requests from forks.

## Translations

- Check that the meaning matches the English line, not the exact words. Natural speech is better than a word-for-word copy.
- Words like UPI, Aadhaar, PAN, DigiLocker and OTP can stay in English.
- An empty value `""` is fine: the English shows in its place.
- Remind the author that a second speaker of the language must read it before merge.

## Tone of your comments

Many contributors are translating for the first time. Be kind, short and specific, and suggest the fix.
