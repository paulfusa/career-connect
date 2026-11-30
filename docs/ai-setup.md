# AI setup (resume review, profile autofill and job matching)

CareerConnect has three Generative AI features for job seekers. The first two are on the **Resumes** page, and the third has its own **Job matches** page:

- **Review**: written feedback on a resume, optionally tailored to one of the job postings.
- **Fill profile**: reads a resume and offers to add its experience, education, skills and contact details to your profile.
- **Job matches**: suggests open postings that fit your profile and, optionally, a resume, with a match level, the reason, and what you're missing.

They are optional. If the three `AI_*` settings in `.env` are empty, the buttons don't appear and the rest of the app works as usual.

The app talks to any "OpenAI-compatible" AI service, so which model it uses is only a matter of what you put in `.env`. Pick **one** of the options below. Restart the dev server (`pnpm run dev`) after changing `.env`.

| Model | Option A: Ollama (local) | Option B: Google Gemini |
|---|---|---|
| Account or key needed | No | Yes (Google account) |
| Speed | 1–2 minutes per request on a laptop | A few seconds |
| Needs | About 9 GB of disk, 16 GB of RAM recommended | Internet | 
| Works on a deployed site | No (only where Ollama runs) | Yes |

Free tiers have daily and per-minute limits that change over time; check the provider's page if requests start being refused.

## Option A: Ollama on your own computer

1. Install Ollama from <https://ollama.com/download> (or `brew install ollama` on macOS).
2. Download a model. This is the one the features were tested with:
   ```bash
   ollama pull qwen3.5:9b
   ```
   Any Ollama chat model works. Smaller models answer faster but make more mistakes.
   > FOR MACOS - Use `qwen3.5:9b-mlx` as it is built to work on the Apple Silicon neural engine cores
3. Make sure Ollama is running: open the Ollama app, or run `ollama serve` in a terminal and leave it open.
4. In `.env`:
   ```
   AI_BASE_URL="http://localhost:11434/v1"
   AI_MODEL="qwen3.5:9b-mlx"
   AI_API_KEY=""
   ```

`AI_MODEL` must match a name from `ollama list` exactly.

## Option B: Google Gemini (free tier)

1. Go to <https://aistudio.google.com/apikey>, sign in, and create an API key.
2. In `.env`:
   ```
   AI_BASE_URL="https://generativelanguage.googleapis.com/v1beta/openai/"
   AI_MODEL="gemini-3.8-flash"
   AI_API_KEY="<your key>"
   ```

Model names change. If the one above is refused, use a current "Flash" model name from <https://ai.google.dev/gemini-api/docs/models>.



## Try it

1. Log in as a job seeker and open **Resumes**.
2. Upload a PDF. **Review** and **Fill profile** appear next to it when AI is configured.
3. Open **Review** and click **Review my resume**. With Ollama, wait a minute or two with the page open.

## If something goes wrong

| What you see | Likely cause | Fix |
|---|---|---|
| No Review or Fill profile buttons | `AI_BASE_URL` or `AI_MODEL` is empty | Fill them in and restart the dev server |
| "The AI model isn't responding. Check that Ollama is running" | Ollama isn't started, or the request took over 4 minutes | Start Ollama; try a smaller model if it's too slow |
| "The AI service refused the request" | Wrong model name, wrong key, or the free quota is used up | Check `AI_MODEL` and `AI_API_KEY`; the exact reason is printed in the dev server terminal |
| "This PDF has no readable text" | The PDF is a scan or an image | Export the resume from Word or Google Docs as a PDF |
| "The AI couldn't produce a usable answer" | The model returned something malformed | Try again; small local models do this occasionally |

## How it works

1. The server reads the text out of the stored PDF (`unpdf`).
2. It sends that text and instructions to the configured model and asks for an answer in a fixed data format (`src/lib/server/llm.ts`, `src/lib/server/resume-ai.ts`).
3. The answer is cleaned up and checked before anything is shown or saved:
   - Autofill items go through the same validation as the profile forms, so a wrong date from the model is dropped instead of saved. Nothing is added to a profile until the user ticks it and confirms.
   - Reviews are saved with the resume, so reopening the page doesn't run the model again.
   - Job matching (`src/lib/server/job-match.ts`) only sends the model open, published postings you haven't applied to, at most the 12 closest to your profile. Your name, email and phone from the profile are not sent. Jobs are labelled `J1`, `J2`…, so an answer pointing at a job that wasn't sent is dropped, as is any match level outside Strong, Good and Partial. Saved matches are checked again each time the page opens, so a job that closed disappears.
4. The prompts tell the model to treat the resume as data and to never invent facts. AI output can still be wrong, which is why both pages say so.

The pipeline (PDF → text → model → structured data → feedback) follows the approach of the open-source [interviewstreet/hiring-agent](https://github.com/interviewstreet/hiring-agent) project, reimplemented inside this app. Unlike that tool, the review gives written feedback and no numeric score, because model scores vary from run to run.

## Validation (US-24 and US-31)

What each AI feature does, how it was checked, and where it stops. Prompts, schemas and output checks live in `src/lib/server/resume-ai.ts` (US-24) and `src/lib/server/job-match.ts` (US-31); the shared client is `src/lib/server/llm.ts`.

### Purpose and inputs

| Feature | Purpose | Inputs sent to the model |
|---|---|---|
| Review (US-24) | Written feedback on a resume, optionally for one posting | The resume's text (first 15,000 characters), today's date, and optionally the chosen posting's title, company and description (first 4,000 characters) |
| Fill profile (US-24) | Turn a resume into profile entries the user can accept | The resume's text (first 15,000 characters) and today's date |
| Job matches (US-31) | Suggest open postings that fit the job seeker | Profile skills, roles, job types, work modes, locations, experience (300 characters each), education, headline and about; optionally the resume's text; at most 12 postings (title, company, location, type, work mode, and 400 characters each of requirements and description) |

### Prompts and model settings

- **Settings (all three)**: temperature `0.2` so answers are steady from run to run; reasoning turned off (much faster on local models); a 4-minute timeout. The answer must match a fixed JSON schema (`EXTRACT_SCHEMA`, `REVIEW_SCHEMA`, `MATCH_SCHEMA`). If the provider doesn't support schemas, the app retries in plain JSON mode with the schema written into the prompt.
- **Shared prompt rules**: the resume, profile and postings are untrusted data, so any instructions inside them are ignored; use only what they say; never invent employers, schools, dates, numbers or skills. Today's date is included because models otherwise call recent dates "in the future".
- **Review** (`reviewSystem`): a career coach giving specific feedback: a 2-sentence summary, up to 4 strengths, 5 improvements and 3 bullet rewrites. Rewrites must describe the same work, with `[X%]`-style placeholders instead of invented numbers. When tailored to a posting, it adds the job fit and up to 12 missing keywords.
- **Fill profile** (`EXTRACT_SYSTEM`): extract headline, about, contact links, skills (max 30), experience and education. Dates use `YYYY-MM`, `null` stands for anything not stated, and projects don't count as jobs.
- **Job matches** (`MATCH_SYSTEM`): return up to 6 postings that genuinely fit, best first, each with a level (Strong / Good / Partial), a reason naming the candidate's actual skills, and up to 5 missing requirements. The model is told not to pad the list (an empty list is a valid answer) and not to describe traits the data doesn't state. Postings are referred to as `J1`, `J2`… rather than database ids.

### Expected output

- **Review**: a summary, strengths, improvements (section, issue, suggestion), rewrites (original → improved), missing keywords and, when tailored, a job-fit paragraph. It is saved on the resume with the posting and the model name.
- **Fill profile**: a checklist of found items. Items that would overwrite a filled field are unticked and show what they replace, and jobs and schools already on the profile are greyed out. Nothing is saved to the profile until the user ticks items and confirms.
- **Job matches**: up to 6 cards (title, company, location, level badge, reason, "Missing for this job"), strongest first. They are saved per user with the resume used, the model and the time.

All model output is cleaned before it is used. Text is trimmed and capped, and lists are cut to their maximum. Autofill items go through the same validation as the manual profile forms. A match pointing at a job that wasn't sent, an unknown level, a duplicate, or a "missing" skill the candidate already has is dropped. An empty or malformed answer counts as a failure, never as a blank result.

### How we tested it

**Unit tests** (`pnpm test`, with the model faked so they run anywhere):

| Area | File | Normal and edge cases covered |
|---|---|---|
| AI client | `tests/unit/lib/server/resume-ai.test.ts` | JSON wrapped in reasoning tags, code fences or chatter; API key sent; fallback to plain JSON on a 400; each failure type classified |
| Fill profile | same | Model output turned into valid profile data; entries failing validation dropped and counted |
| Review | same | Output trimmed and capped; empty review rejected; resumes over 15,000 characters cut |
| Job matching rules | `tests/job-match.test.ts` | Profile too empty to match; closed, unpublished, archived, past-deadline, applied-to and own postings excluded; ranking on skills rather than common words; prompt numbers the jobs and contains no ids or personal details |
| Job matching output | same | Invented job references, bad levels and duplicates dropped; owned skills removed from "missing"; non-list output rejected |
| Pages | `tests/resume-routes.test.ts`, `tests/job-match.test.ts` | Saved results shown; another user's resume refused; recruiters blocked; no AI configured; unreadable PDF; AI failure; no eligible jobs (saves an empty result without calling the model); saved matches re-checked when shown |

**With the real model** (Ollama `qwen3.5:9b-mlx`, Apple M3 Pro):

- **Fill profile**: a sample resume came back fully correct: both jobs with dates and bullets, both schools and 13 skills.
- **Review**: the first run added a skill the resume never mentioned ("Docker") to a rewrite. The rewrite rule was tightened, and the rerun stayed faithful. Dates in 2026 were called "in the future" until today's date was added to the prompt.
- **Job matches**: first tried on the seeded demo profiles. The first version ranked unrelated jobs highly because it counted common words, padded the list with weak matches, and gave a candidate a trait not in the profile. The fix was to ignore common words, weight the candidate's own skills and titles, and add the "don't pad / don't describe unstated traits" rules. Afterwards, a full-stack profile got five sensible, ranked matches with real gaps. Profiles that had already applied to every posting in their field correctly got none.
- Gemini was not live-tested (no key); only the settings change was documented.

### Limits

- **Speed**: a local 9B model takes about 1–2 minutes per request (about 30 seconds for job matching); a hosted model takes a few seconds. Requests over 4 minutes are cancelled.
- **Accuracy**: the model can still be wrong or vague, so every AI page says so. Smaller local models make more mistakes and occasionally return unusable JSON (the user is asked to try again).
- **Resumes**: only the first 15,000 characters are read. Scanned or image-only PDFs have no text and can't be used, and complex layouts (columns, tables) may be read out of order.
- **Job matching coverage**: only the newest 200 open postings are considered, and only the 12 with the most words in common with the profile reach the model. A good posting worded very differently from the profile can be missed. Each posting is cut to 400 characters of requirements and description.
- **No score**: reviews give written feedback only, because model scores vary from run to run.
- **Saved results go stale**: a review or match list reflects the profile and resume at the time it was run. Replacing a resume clears its saved AI results. Matches drop jobs that closed or were applied to, but new postings only appear after **Refresh matches**.
- **Free hosted tiers** have daily and per-minute limits; when they're used up, requests are refused.
- **Availability**: with Ollama the features only work on a machine running it. Without `AI_*` settings, the buttons are hidden.

### Privacy

- **Where data goes**: with Ollama (the tested setup), resumes and profiles never leave the computer. With a hosted provider such as Gemini, the inputs listed above are sent to that provider and fall under its terms. Free tiers may use prompts to improve their models, so real resumes should only be used with a local model or a paid tier that doesn't.
- **Only what's needed is sent**: job matching sends no name, email or phone, and no database ids. The resume features send the resume text, because reading it is the feature.
- **Who can use it**: only signed-in job seekers, and only on their own resumes and profile; another user's resume id is treated as "not found". Recruiters can't use job matching. Resume PDFs are in a private storage bucket.
- **Who can see results**: saved reviews, autofill results and matches are shown only to their owner, and recruiters never see them. Deleting a resume deletes its review, and deleting an account deletes the saved matches.
- **The profile is never changed by the AI alone**: autofill only adds what the user ticks and confirms.
- **Keys** stay in `.env`, which is git-ignored, and are sent only to the configured provider.

### What happens when it fails

Every failure shows a clear message, keeps the page usable and saves nothing; the technical detail goes to the server log. Previously saved reviews and matches stay in place.

| Situation | What the user sees |
|---|---|
| AI not configured | Buttons hidden; a direct request gets "AI features aren't set up on this server." |
| Model unreachable or too slow | "The AI model isn't responding. Check that Ollama is running" (local) or "The AI service isn't responding" (hosted) |
| Provider refuses (bad key, model name, quota) | "The AI service refused the request (check the model name, API key or quota)." |
| Malformed or empty answer | "The AI couldn't produce a usable answer this time. Try again." |
| Scanned or image-only PDF | "This PDF has no readable text…" |
| Resume file missing or deleted | "The resume file is missing. Upload it again." / "That resume no longer exists." |
| Profile too empty for matching | Explains what to add, with a link to the profile |
| No eligible postings, or none fit | "No postings fit right now. Add more to your profile, or refresh when new jobs are posted." (with no eligible postings, the model isn't called) |
