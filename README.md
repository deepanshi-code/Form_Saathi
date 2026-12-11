# Form Saathi

Explains confusing official forms (bank, government, legal, college) field by field, in simple English and Hindi.

**Live:** https://deepanshi-code.github.io/Form_Saathi/

## Problem

Official forms use small print, jargon and unclear boxes. First-time applicants (for example, at 18) and older family members both get stuck. Mistakes mean rejected forms, repeat visits, paying agents, or embarrassment at the counter.

*Evidence so far:* one personal experience (bank account opening form).
TODO: add findings from interviews and the collected forms.

## Status

| Part | State |
|---|---|
| Website skeleton (list, field-by-field view, Hindi/English, search) | Done, live on GitHub Pages |
| Ask Saathi assistant (type or speak in English/Hindi/Hinglish; finds the form or jumps to the box; answers only from the verified guides) | Done |
| Listen (read aloud) and "My answers" printable sheet (answers stay only in the browser) | Done |
| Share links with previews (one page per form in f/, plus sitemap.xml), "Report a problem" per form, accessibility fixes (keyboard focus, skip link, contrast) | Done. To appear on Google, submit sitemap.xml in Google Search Console |
| Automated checks (node tools/check.mjs); a small summary file for the home page (forms/bundle.js, about 200 KB compressed) with each full guide loaded only when opened (data/<id>.json) | Done |
| Works offline for forms already opened (sw.js), and a document checklist for each life situation (tick and print) | Done |
| Ready to serve: form pictures in WebP (14 MB in all, half of JPEG), site icon, installable app (manifest.webmanifest), robots.txt, 404 page, canonical link, content security policy, privacy note in the footer | Done |
| Text size button (Aa), "Recently opened" forms, gentle format checks in My answers (date, mobile, PIN, IFSC, email) | Done |
| Tests: node tools/test.mjs (46 search, privacy and AI-server tests); node tools/check-links.mjs (official source links) | Done |
| Optional AI answers in Ask Saathi (Gemini via a Cloudflare Worker; answers only from the verified guides) | Code ready and tested with a mock; needs setup: [worker/README.md](worker/README.md) |
| Verified form guides | 54 (61 guides in all): SBI, PNB\*, Bank of Baroda\*, HDFC, Canara Bank, Post Office\* and Jan Dhan\* savings accounts, Form 121 (earlier 15G)\*, PAN (Form 93), Aadhaar (Form 1), Voter ID (Form 6 and Form 8), Learner's licence (Form 2), Fresh passport, Birth registration (Form 1)\*, LPG connection KYC\*, National Scholarship Portal\*, PM-Vidyalaxmi education loan, UGC anti-ragging undertaking, Uttarakhand caste certificate\*, Uttarakhand permanent residence certificate\*, Driving licence (Form 2)\*, EPF withdrawal (Composite Claim Form)\*, PAN correction (PAN CR-01)\*, Death registration (Form 2)\*, Bank nomination (2025 Nomination Form)\*, Sukanya Samriddhi account\*, Voter ID Form 7 (deletion)\*, Voter ID Form 6B (Aadhaar)\*, EPF Form 11\*, Vehicle ownership transfer (Forms 29 and 30)\*, SBI NEFT/RTGS\*, Uttarakhand ration card\*, Uttarakhand marriage registration (UCC Form 1)\*, Uttarakhand income certificate\*, Name change (Gazette of India)\*, SBI KYC update\*, PPF account\*, UPCL electricity connection\*, Atal Pension Yojana\*, PMSBY\*, PMJJBY\*, SBI account closure\*, Senior Citizens' Savings Scheme\*, Kisan Credit Card\*, NPS registration\*, RTI application, Form 124 (earlier 12BB)\*, Railway reservation slip\*; International: Schengen visa, Canada visitor visa (IMM 5257)\*, Passport re-issue, NRI account (NRE/NRO)\*, Form A2 (sending money abroad)\* |
| Not yet verified | Uttarakhand tenant police verification, Police Clearance Certificate and Uttarakhand EWS certificate (forms only visible after logging in to the portal); SBI cheque book request and how to fill a cheque; Railway student concession (the certificate is printed only in order books for schools); US visa DS-160 (official US sites block automated checks) |
| "On the form" view (official form image + spotlight per box) | 48 forms. Not possible for passport (fresh and re-issue), PCC, NSP, PM-Vidyalaxmi, anti-ragging and tenant verification: they are online forms with no official paper form to show. |

\* Shown with a caution note: the official source found is older or indirect (details on each page).
| AI explanations for any uploaded form | Not started (needs a small server, later) |

## How it works

Code structure and design decisions: [docs/how-it-works.md](docs/how-it-works.md).

## User testing

Plan and results template: [docs/user-testing](docs/user-testing/plan.md). Round 1 (5 users) not yet done.

## Run it

Double-click `index.html`. No install, no server.

## Add a new form

1. Copy `forms/sbi-account-opening.js` to `forms/<new-id>.js` and change `id`.
2. Fill in every field from the **official** form and its instructions. If the official documents don't answer something, write "ask the branch/office". Never guess.
3. Give every field a `quick` answer: what to write in that box, in at most 12 words (English) and a short natural Hindi line. It must come only from that field's own verified text. This is what users see first.
4. If a rule changed recently (so older advice is wrong), add a `changed` note to that field.
5. Add a short name and icon for it in `forms/catalog.js` (its position there is its position on the site).
6. Set `verified: true` only after you have checked every field against the official source. Fill in `source` and `lastChecked`.
7. Rebuild and check, then update the `?v=` date on all links in `index.html` so browsers fetch the new version:
   ```bash
   node tools/build-data.mjs
   ```
   ```bash
   node tools/check.mjs
   ```
   `build-data` writes a short summary of every guide to `forms/bundle.js` (the one file the home page loads) and each full guide to `data/<id>.json` (loaded when that form is opened, and read by the optional AI). `check` lists anything broken (missing Hindi, a quick answer over 12 words, a layout that doesn't match the boxes, a missing image) and reminds you about guides last checked more than 6 months ago.

### Optional: show the boxes on the real form ("On the form" view)

1. Render the pages of the official PDF that contain boxes to WebP images in `forms/img/` (for example `<new-id>-1.webp`, about 1150 px wide, quality 70; WebP is about half the size of JPEG).
2. In `forms/layout.js`, add an entry with the image paths and one list of `spots` per field, in the same order as `fields`. Each spot is `{ page, x, y, w, h }` in percent of the page, where `page` is 0 for the first image.
3. Check every spot visually before publishing: the highlight must cover exactly the box it describes.

PAN's layout is in `forms/layout.js`; every other form has its own `forms/layout/<id>.js`, loaded only when that form is opened. Add the form's id to `LAYOUT_FILES` in `forms/layout.js` only after checking every spot on an overlay.

## Rules

- No real personal data (Aadhaar, PAN, signatures) is ever stored or collected.
- Every guide shows whether it is verified. Unverified guides warn the user.
- The issuing bank or office has the final word. This tool only explains.
