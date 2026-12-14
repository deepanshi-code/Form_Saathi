# User Testing Plan: Form Saathi, Round 1

Everything to run five test sessions. Print the kit ([print-kit.html](print-kit.html): open it in a browser and press Ctrl+P), score each filled form with the [answer key](answer-key.md), and write results in the [results sheet](results-template.md).

## 1. Goal

Find out whether Form Saathi helps people fill official forms **correctly**, and where the site itself confuses them.

### Questions and hypotheses

| # | Hypothesis | Measure | Counts as "supported" if… |
|---|---|---|---|
| H1 | People make fewer errors with Form Saathi | Error rate on the answer key (errors ÷ items scored) | At least 4 of 5 people have a lower error rate with the site |
| H2 | People feel more confident with Form Saathi | Confidence 1–5 after each form | At least 4 of 5 rate the "with site" form higher |
| H3 | People can find the right guide quickly | Time to open the right guide (Task 0) | At least 4 of 5 find it within 60 seconds, without help |
| H4 | Hindi readers understand the Hindi guide | Explain 3 boxes back in their own words | Both Hindi readers explain at least 2 of 3 correctly |
| H5 | People notice "changed" and caution notes | Ask after the task | At least 3 of 5 mention one without a hint |

Write the "supported if" rule down **before** testing and don't change it afterwards. A hypothesis that turns out false is a useful result: report it honestly.

## 2. Design (and why)

- **Each person fills two forms:** Voter ID Form 6 and PAN Form 93. They fill one **without** the site and one **with** it, so every person is compared with themselves.
- **The forms swap between people**, so a harder form doesn't always land on the same side:

  | Participant | Form A, **without** the site | Form B, **with** Form Saathi |
  |---|---|---|
  | P1, P3, P5 | Voter ID Form 6 | PAN Form 93 |
  | P2, P4 | PAN Form 93 | Voter ID Form 6 |

- **"Without" always comes first.** If someone used the site first, they would carry what they learned into the second form and spoil the "without" result. The cost: people are a little practised by the second form. Mention this limit in your report.
- **Score error rates, not raw counts.** The two forms have different numbers of scored items (12 and 16), so compare errors ÷ items.
- **In the "without" part, no phone and no Google.** This measures the form on its own. Real people might search online or ask someone; mention that too.

## 3. Participants (5 people, all 18 or older)

| # | Who | Why |
|---|---|---|
| P1 | A student aged 18–19 | Main target user |
| P2 | Another first- or second-year student, not from your own class | Main target user |
| P3 | A parent or relative who mostly reads Hindi | Tests the Hindi; often fills family forms |
| P4 | A parent or relative, any language, less used to phones | Older, less confident user |
| P5 | Someone who has never seen a voter ID or PAN form | Hardest case |

Don't test only close friends or classmates in CSE: they are kinder and more tech-savvy than real users, so results will look better than reality. Anyone who has seen Form Saathi before can't take part.

## 4. Before testing

1. **Tell your project guide** you are running a small usability test with adults and fake data. Ask whether your department needs any approval.
2. **Print** (for each participant, plus one spare):
   - a blank **Voter ID Form 6** (`https://voters.eci.gov.in/formspdf/Form_6_English.pdf`) and **PAN Form 93** (`https://tinpan.proteantech.in/downloads/pan/download/Form%2093.pdf`); both links are also in each guide's "Source";
   - the print kit: persona card, consent script, observer sheet and question sheet.

   If a link doesn't open, take the form from the official site's forms page, and write down which version you used.
3. **Phone:** charged, mobile data on, https://deepanshi-code.github.io/Form_Saathi/ open on the home page, text size normal, English. Clear its history so "Recently opened" is empty: in Chrome, Settings → Site settings → All sites → deepanshi-code.github.io → Delete data.
4. **Practice run (pilot):** do one full session with a friend who won't be a participant. Fix anything unclear in the kit and check the timings. Don't count this session in the results.

## 5. The session (about 30 minutes)

| Step | Time | What you do |
|---|---|---|
| 1. Consent | 2 min | Read the consent script from the kit and get a clear "yes". |
| 2. Persona | 1 min | Give the persona card: "Pretend you are Riya. Use only these details." |
| 3. Form A, without the site | ≤ 10 min | Give the blank Form A and a pen. "Fill this as if it were real. I can't answer questions." Start the stopwatch; stop it when they say they're done. |
| 4. Task 0: find the guide | ≤ 2 min | Give the phone on the home page. "Find the help for this form on this website." Time it and note how: search, a "Try" button, a tile, a life situation, or Ask Saathi. If it takes more than 2 minutes, open it for them and note that they failed. (Both test forms have a "Try" button on the home page, so this will probably be quick; test finding other forms in Round 2.) |
| 5. Form B, with the site | ≤ 12 min | "Now fill this form. Use the website however you like." Time it. Don't show them any feature. |
| 6. Questions | 5 min | Use the question sheet. Hindi readers: switch the guide to हिंदी, point to 3 boxes and ask, "What does this mean, in your own words?" |

If someone runs out of time, stop and score what is written; note "stopped at the time limit".

### Rules for you during the session

- **Don't help.** If asked, say: *"What would you do if I weren't here?"* Note the question; it is data.
- **Don't defend the site.** If they criticise it, write it down and say thank you.
- **Write their exact words**, especially at "I don't understand" moments.
- **They can stop at any time**, without giving a reason.

## 6. Scoring and analysis

1. After each session, score both forms with the [answer key](answer-key.md): mark each item ✓, ✗ or "not scored". Error rate = ✗ ÷ (✓ + ✗).
2. Ideally a second person scores the same forms on their own. If you disagree on any item, discuss and write down the reason. This shows your scoring is fair.
3. In the results sheet, write for each person: error rate without and with, time, confidence, questions asked, and how they found the guide.
4. **Report all five people, then the median.** With five people, don't calculate p-values and don't write "reduces errors by X%". Write it like this:

   > "In a small test with 5 adults using a fake identity, 4 of 5 made fewer errors with Form Saathi (median error rate 45% without, 15% with)."
5. List every problem on the site and mark it:
   - **High:** it stopped them;
   - **Medium:** it slowed them down or caused an error;
   - **Low:** it was annoying.

   Fix all High problems, then test again with 2–3 new people (Round 2).

## 7. Privacy and safety

- Only the fake identity goes on the forms. Shred the filled forms after scoring, or keep them only in a project folder; never photograph a form with real details on it.
- Use P1–P5 in every note and on GitHub, never real names.
- No audio or video recording unless the person clearly agrees. Notes on paper are enough.
- Everyone must be 18 or older. Anyone can stop at any time.

## 8. Limits to state in your report

- 5 people can show *where* problems are, but can't prove the site works for everyone.
- People had some practice by the second form ("without" always came first).
- The "without" part didn't allow phones, while real users might search online.
- The persona is fake, so people may take it less seriously than their own form.
- Only two forms were tested out of 61.
