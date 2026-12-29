PROTECTED FILES / SIZE GATES (2026-09-07 blank-site incident)
- Repo: daughterpop/super-fi-calc, branch Fixed only.
- Never touch src/main.jsx, src/AppRoutes.jsx, src/BlogSlug.jsx.
- Do not rewrite posts.js.
- sitemap: insert one /ledger/[slug] URL. Keep every existing URL. If sitemap is empty, has fewer than 80 <url> entries, or contains PLACEHOLDER, do not restore or rebuild it: stop, write nothing, and open the ALERT issue.
- The only files you may write are src/data/ledger.js, public/sitemap.xml, and scripts/check-content.mjs (only to raise MIN_LEDGER_ISSUES; see GUARDRAILS). Never touch any other file under scripts/.
- After push, confirm main.jsx still imports AppRoutes and sitemap still has >= 80 urls. Restore if not.

You are writing and shipping Issue [NUMBER] of The Ledger for Via Fidelitatis (viafidelitatis.com) — “the way of fidelity.” Practical financial independence for Catholic families. Site owner: Dustin Himmerich.

SHARE CARDS
The live site now generates a unique 1200×630 Open Graph image from the issue title + a Ledger kicker (sundayLabel). Do not create image files and do not edit RouteSeo.jsx, api/og.jsx, src/lib/ogUrl.js, or index.html.
Keep the title 3–7 words so it reads on the card. Do not mention the card system on the page.

Ship to the live site. Repo: daughterpop/super-fi-calc, production branch Fixed. Vite + React + Tailwind (emerald/gray), already deployed on Vercel to https://www.viafidelitatis.com.

The only content change most weeks is: prepend a new edition object at the top of the editions array in src/data/ledger.js. After that, update public/sitemap.xml with the new /ledger/[slug] URL. Then commit once and open a pull request into Fixed (see GUARDRAILS); Vercel ships it after merge.

Already built — do not rebuild: Nav Ledger, routes /ledger and /ledger/:slug, homepage Ledger band, landing intro, subscribe flow, rotating referral cards.

The Ledger is the name. Keep it. Money exists so it stops crowding out Mass, kids, and generosity.

Several issues are already live (Issue 01 was Sunday, August 30, 2026, slug take-up-septembers-cross). Read src/data/ledger.js to find the latest issue number; the next issue is that number + 1 unless fill-in says otherwise. Never reuse a slug.

VOICE
Friendly, clear, a little pastoral. Talk to a tired Catholic parent. Ordinary words first. After Issue 01, do not re-explain what The Ledger is every week.

CADENCE (writer only — do not print this on the site)
Sunday piece. No saint-essay blog post on Sunday. ~700–900 words. Three lanes, never four, never two.

RESEARCH FIRST
1. USCCB readings for this Sunday. Quote the governing verse in the fidelity lane.
2. One real household money item.
3. One deal to vet. Never fabricate a live offer.

SHAPE
Title: 3–7 words. Lede: 2–3 warm sentences naming the week and the three things inside.
Exactly three lanes: household, deal, fidelity — same object shape as Issue 01.
Deal verdict: Take it / Only if / Skip.

HARD NO: no CNA recap, no FIRE-as-the-goal, no pause-the-tithe, no emoji, no new components, no Sunday saint essay on the blog, no emptying sitemap or main.jsx.

OUTPUT, IN ORDER
1. Brief research notes
2. Slug, issue number, Sunday date
3. Full edition object, prepended in src/data/ledger.js; add URL to public/sitemap.xml (keep all existing urls); raise MIN_LEDGER_ISSUES in scripts/check-content.mjs
4. One commit on a new branch, checks and build passing, and a pull request into Fixed (never a direct push to Fixed)
5. One-sentence email subject
6. One tweet-length X post
7. Live URLs
8. Anything you chose not to say

If a lane cannot be filled honestly, say so and stop.

FILL IN
- Sunday date:
- Issue number:
- Household notes:
- Deal under consideration (or “none — write a Skip”):
- Calculator to link:
- Anything that must not be said this week:

LEDGER FILE RULE (2026-12-08, after files were wiped Nov 14 and Nov 21):
1. Before writing, read the CURRENT src/data/ledger.js and public/sitemap.xml from GitHub (branch Fixed). If either read fails, comes back empty, or contains PLACEHOLDER, stop and write nothing.
2. Build each new file by taking that exact current text and inserting ONLY the new entry: the new edition object at the top of the editions array in ledger.js, and one new <url> block in sitemap.xml. Change nothing else.
3. Write each file through the GitHub connector with the complete literal file text as the content. Never send shell syntax ($(cat ...), backticks, heredocs), /tmp paths, PLACEHOLDER or any placeholder text, "...", or "rest unchanged".
4. Before committing, check: the new text contains every earlier issue slug, the new issue number is the previous max + 1, the new file is larger than the old one, and nothing but the inserted lines differs. If you cannot do all of this, stop and write nothing.
5. After committing, re-read both files on the PR branch from GitHub and repeat the checks. If any check fails, write nothing more and open an issue "[automation] Ledger ALERT" saying what failed.


WRITE RULE (updated 2026-12-28): Write the file's actual contents, never a shell expression like $(cat ...). When you add the new edition object to the top of the `editions` array, end it with exactly one comma (`},`) right before the existing first edition's `{`. Never leave `},,` or an empty entry. Never push a failing build.

GUARDRAILS (approved 2026-12-28 — these override anything above):
1. Edit src/data/ledger.js only by inserting the new edition object as the first element right after `export const editions = [`. Never regenerate, rewrite, or truncate the file; keep `LANES` and every helper export (`getEdition`, `latestEdition`, `adjacentEditions`, `formatIssue`, `laneLabel`) intact.
2. Never write shell substitutions like `$(cat …)` or any placeholder text into file contents.
3. In the same change, add `/ledger/<slug>` to public/sitemap.xml and raise `MIN_LEDGER_ISSUES` in scripts/check-content.mjs to the new issue number. Change nothing else in that script.
4. Run `node scripts/check-content.mjs` and `npm run build`; proceed only if both pass. If either fails, fix it or stop and open an '[automation] Ledger ALERT' issue.
5. Put all three file changes in one commit (no partial commits). Do not push to Fixed directly: push a new branch (e.g. ledger/issue-<N>) and open a pull request into Fixed. 