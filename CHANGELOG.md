# Shark Chase changelog

Newest first: one entry per pull request, and the version is the PR number (REL-02). `build.py` reads this
file: the top entry is the version the app shows, and the `App:` lines are what families see in What's new.

Entry format:

```
## <PR number> · <YYYY-MM-DD merge date> · <silent|normal|big>[ · <screen to open>]
Title: <big updates only: the comic title, e.g. New moves!>
Picture: <big updates only, optional: a repo path, e.g. docs/screens/goal_planner.jpg>
- App: <one plain line for the app, second person, what you can do now>
- <plain notes for the repo>
```

- **silent**: repo only (fixes nobody needs to read about). No `App:` lines.
- **normal**: a What's new card on Home. 1–3 `App:` lines.
- **big**: a full-screen page once, then nothing on Home. `Title:` plus 2–4 `App:` lines. A screen after the
  level (`goals`, `races`, `meets`, `more`, `sync`, `add`) turns the button into "Try it".

The PR check fails without an entry for the PR's number (REL-15). Put the entry on top; when merging, keep it
on top of anything that merged meanwhile and set the date to the merge day.

## 27 · 2026-12-05 · normal
- App: After an update, see what's new here.
- App: Your version is at the bottom of More.
- Adds versions and release notes (REL-01–19): this changelog, the build reads it into the app; What's new card on Home, big-update page, What's new list in More, version on the Sync screen; "New version ready · Update" bar when an old copy comes back to the screen; sync files carry the sender's version and refuse a newer data format; the PR check needs an entry here.
