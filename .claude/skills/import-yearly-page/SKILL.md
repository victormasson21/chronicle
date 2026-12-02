---
name: import-yearly-page
description: Bring the site up to date with the user's latest quotes, end to end - read the new clippings at the bottom of the current year's Notion "Articles" page, add them to the Clippings database, refresh data/snippets.json, then commit and push so the site redeploys. Use when the user says "update the quotes", "get the latest quotes", "import the new articles", "add this year's clippings to the DB", or "the latest quote is missing".
---

# Update the quotes

The user pastes new clippings at the bottom of a Notion page **Articles**, one per year, under the "<year> 🪐" page. The site reads `data/snippets.json`, which is exported from the Notion **Clippings** database (data source `3a3e119e-f189-4c5a-8509-f622ea1ca0df`). So a new clipping reaches the site in three moves: page → database row → JSON → push.

Run every step without asking for confirmation; the user starts this skill to have the whole process happen. Stop only where a step below says to.

Reading the page and creating rows go through the Notion connector. The integration token in `.env` sees only the database, so it cannot read the page.

## Steps

1. **Fetch the page** with `notion-fetch`. The 2026 page is `2d8fa31f-4b3a-800a-8f05-c39f914ffa5c`. For another year, `notion-search` for `Articles` and take the hit whose path is "<year> 🪐". A long page is saved to a file whose path the result names.

2. **List the new entries**:
   ```sh
   node scripts/diff-yearly-page.mjs <saved-fetch-file>
   ```
   The script walks the page bottom-up and stops at the first entry already in `data/snippets.json`, because everything above that entry was imported earlier. It prints only the entries below it. Entries that are only an image or a bookmark are left out.
   - **0 new**: tell the user the site is already up to date and stop. Make no commit.
   - **Every entry on the page reported as new**: the page format or the fetch format has changed and the script found nothing it knows. Stop and show the user the first lines of the saved file.
   - The match is fuzzy. For each reported entry, grep a distinctive phrase against `data/snippets.json`. A hit means the row exists with edited text, so leave that entry out.

3. **Create one database row per new entry** with `notion-create-pages`, parent `data_source_id` above. Fetch `collection://3a3e119e-f189-4c5a-8509-f622ea1ca0df` first for the current property names and option lists.
   - `Clipping`: a short label in the style of the existing titles (a hook from the text, under 70 characters).
   - `Type`: `Excerpt` for an article passage, `Quote` for a one-liner, `Note` for the user's own or AI-generated notes (a "(from Google Gemini)" line marks one).
   - `Year`: the page's year. The app's filter is built from this property, so every row needs it. If the option does not exist yet, add it to the database first, or the write fails.
   - `Tags`: one or two from the option list in the schema.
   - `Publication`, `Source`, `date:Added:start`: only from what the entry states, such as a link to the article (Guardian and NYT URLs carry the date in the path) or a named outlet in the text. Leave a field empty when the entry does not state it; a guessed publication is worse than a blank one, because the app links it as fact.
   - `content`: the entry's paragraphs as Markdown, `<br />` runs turned into paragraph breaks, bold kept, a repeated paragraph kept once.

4. **Refresh the JSON**: run the `update-from-notion` skill, incremental mode.

5. **Verify**: `pnpm test`, then `pnpm build`. If either fails, stop and show the output; do not commit.

6. **Publish**: commit `data/snippets.json` as `data: sync from Notion (+N)`, then push with the command in `CLAUDE.md`. The push deploys the site.

7. **Report**: rows created, entries left out as already present, and which new rows have no publication, source or date, so the user can fill them in Notion.

## Limits

- Leave the yearly page as the user pasted it. A "LAST DATABASE UPDATE" line on it is the user's own marker: the script treats it as a stopping point, and nothing moves or rewrites it.
- Leave `Last surfaced` and `Times surfaced` empty. Seen-state lives on the device, not in Notion.
- Create no row for an entry the grep in step 2 confirms is present, even when the script lists it. A second row would show the same quote twice until the exporter drops one, and the dropped one may be the row whose id the app already knows.
