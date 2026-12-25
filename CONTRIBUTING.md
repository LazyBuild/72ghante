# Helping with 72 Ghante

Thank you. Two kinds of help matter most.

## Fixing the English

If a line is wrong, unclear or doesn't fit how your family lives, open an issue or a pull request that changes `content/en/checklist.json`. Say why in a sentence.

## Translating

1. Copy `content/en/checklist.json` to `content/<code>/checklist.json`, using the language code (for example `hi` Hindi, `hi-Latn` Hindi in Roman letters the way families write on WhatsApp, `te` Telugu, `ta` Tamil, `kn` Kannada, `bn` Bengali, `mr` Marathi, `gu` Gujarati, `ml` Malayalam, `pa` Punjabi, `or` Odia).
2. Change only the text on the right of each line. Keep every key on the left exactly as it is.
3. Leave a line as `""` if you haven't translated it yet. The English shows in its place.
4. Write it the way you would say it to your own parents: plain, warm and short. Don't translate word for word.
5. Keep emergency numbers like 112, 1930 and 1077 in ordinary digits (0-9), because that's what people dial.
6. Don't add links, web addresses or email addresses. The checks will stop them.
7. Open a pull request. Someone else who speaks the language reads it before it is merged.

Words like UPI, Aadhaar, PAN, DigiLocker and OTP can stay as they are if that's what people say in your language.

## Running the checks yourself

```
node scripts/check.mjs
```
