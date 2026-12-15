# Newsletter: "OK or not OK?" quiz

Files:
- `newsletter-he.html`: Hebrew email
- `newsletter-en.html`: English email

## Who gets which email
- **English newsletter** → everyone who signed up in English, from any form (quizzes, contact, waivers, topo downloads): `recipients/newsletter-en-recipients.csv`
- **Hebrew newsletter** → everyone who signed up in Hebrew, from any source: `recipients/newsletter-he-recipients.csv`
- `recipients/check-language-manually.csv`: 2 people the sheet doesn't show a language for (both took the clipping quiz with English names). Add them to the English list if that looks right.

The lists come from the lead sheet, deduplicated by email, without obvious test or spam entries. Language comes from the sheet's language column, otherwise from the form (English or Hebrew waiver), the page, or a Hebrew name/message. People who already took this quiz are marked `already_took_ok_or_not` and listed last: you can skip them. **The `recipients/` folder holds personal data and is excluded from git.** Rebuild the lists right before sending if new leads came in.

Send in BCC or through a mailing tool, never with every address in "To".

Both are email-safe HTML (tables and inline styles). Paste the HTML into your email tool's "code / HTML" block, or open the file in a browser, select all and paste it into Gmail.

The cover images load from `https://climbing-cyprus.com/pics/ok-or-not-quiz-square-he.jpg` and `-en.jpg`, and are already live (checked 2026-12-15).

## Hebrew
Subject (pick one):
1. תקין או לא תקין? 10 מצבים מהשטח
2. מסלול של 30 מטר, חבל של 50. זו בהכרח טעות?
3. בוחן חדש: מה באמת מסוכן בטיפוס?

Preheader: 10 מצבים מהשטח. חלקם נראים מסוכנים ובסדר גמור, וחלקם נראים תמימים ובכלל לא. כמה תזהו?

## English
Subject (pick one):
1. OK or not OK? 10 situations from the crag
2. 30 m route, 50 m rope. Necessarily a mistake?
3. New quiz: what’s actually dangerous at the crag?

Preheader: 10 situations from the crag. Some look risky and are fine; some look harmless and are not. How many will you spot?

## Tracking
Every link carries `utm_source=newsletter&utm_medium=email&utm_campaign=ok-or-not-quiz`, and quiz leads record it through `lead-tracking.js`, so you can see in the lead sheet who came from the newsletter. On Facebook the source is `utm_source=facebook`.
