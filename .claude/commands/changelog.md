Update or create `CHANGELOG.md` in the project root. Commits are grouped under `## YYYY-MM-DD` headings, newest date first. Invoke this before every merge.

## Steps

### 1 — Read the current state

Run:
```
git log --pretty=format:"%ad|%s" --date=short --no-merges
```

This gives every non-merge commit as `DATE|SUBJECT`, one per line.

### 2 — Check for an existing CHANGELOG.md

**If `CHANGELOG.md` does not exist**, proceed to step 3 using all commits from step 1.

**If `CHANGELOG.md` exists**, read it and collect every bullet (`- <text>`) already present. Filter the commit list from step 1 to only commits whose subject does not already appear as a bullet in the file. Use only these new commits going forward. If there are none, report "Changelog is already up to date" and stop.

### 3 — Group commits by date

Group the (new) commits by their date field. Within each date, preserve the order returned by git (newest first).

### 4 — Write the file

**If creating from scratch:**
Write `CHANGELOG.md` with this structure:
```
# Changelog

## YYYY-MM-DD
- <subject>
- <subject>

## YYYY-MM-DD
- <subject>
```
Dates newest first. No blank line between the last bullet and the next `##` heading.

**If updating an existing file:**
Prepend new date sections directly after the `# Changelog` heading, before the first existing `##` section. If a new commit falls on the same date as the topmost existing section, merge the bullets into that section rather than creating a duplicate heading.

### 5 — Confirm

Report which dates were added or updated and how many bullets were written.
