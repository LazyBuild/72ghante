# 72 Ghante

What every Indian home should have ready for three hard days: UPI down, no phone network, no power. And for the day someone in the family suddenly can't act.

This repository holds the checklist text and its translations. The website at [lazybuild.xyz/72ghante](https://lazybuild.xyz/72ghante) shows it.

## What's here

| Path | What it holds |
| --- | --- |
| `content/en/checklist.json` | The checklist in English, one short line per key |
| `content/en/agent.md` | Instructions you can paste into ChatGPT, Gemini, Claude or Grok so it walks you through the checklist |
| `content/<language>/checklist.json` | The same lines in another language (Hindi is `hi`, Hindi in Roman letters is `hi-Latn`, Telugu is `te`, and so on) |
| `scripts/check.mjs` | Checks every translation before it can be merged |

## How a change reaches the website

1. You open a pull request here with a fix or a translation.
2. The checks run: same keys as English, no links or code added, emergency numbers kept.
3. A maintainer reviews it. A second speaker of the language reads every translation before it is merged.
4. After the merge, a pull request is opened on the website's private repo with the new text.
5. A maintainer reviews that one too. The website changes only when it is merged.

## Help translate

See [CONTRIBUTING.md](CONTRIBUTING.md). You don't need to be a programmer; a simpler way to translate in your browser is coming.

## Rules and records

- [GOVERNANCE.md](GOVERNANCE.md): who approves changes and the review rules
- [CHANGELOG.md](CHANGELOG.md): what changed in the text, by date
- [docs/SOURCES.md](docs/SOURCES.md): where each part comes from
- [SECURITY.md](SECURITY.md): how to report a problem privately
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): how we treat each other

## Not a government guide

72 Ghante is a community project by LazyBuild. It is not a government website and is not endorsed by any government body. It is general guidance, not legal, medical or financial advice.

## Licence

The text is CC BY 4.0: copy it, translate it, adapt it, and credit "72 Ghante by LazyBuild". See [LICENSE](LICENSE).
