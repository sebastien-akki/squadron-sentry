## 0.5.0 · 2026-12-11

- Fix with an agent is now at the end of each row, and in the bar of the ticked errors: they all go to one agent, each with its stack trace and its plan when there is one.
- The f key fixes the ticked errors when there are some, otherwise the current row.

## 0.4.1 · 2026-12-11

- Built on the extension library published by Squadron (API 1.32) instead of a copy taken from the app; nothing changes in use.

## 0.4.0 · 2026-12-09

- The panel is now one table: the filters All, Same cause, Nothing to fix, Plan ready and Back replace the triage block, and the Triage and Plan columns show where each error stands.
- Each row shows the error's status (New, Back, Escalating), its users, events, age and last seen; the Users, Events, Age and Last headers sort the list.
- A click on a row unfolds its detail in place: Fix with an agent, Analyse and plan, Resolve, Ignore, Open in Sentry, the analysis with its date, and the stack trace.
- Ticked errors get a bar at the bottom to resolve, ignore or merge them. Merging and resolving all now ask in place, with Cancel, instead of a second click.
- Not seen for [n] days › List turns the table into that list, with Resolve and Resolve all.
- Keyboard: j and k move, x ticks, o opens, r resolves, i ignores, m merges, a analyses, f fixes, Esc closes, ? lists them all. The letters are the same in French.
- With several Sentry organizations, Projects lists the projects under each of them.
- Add an organization in the panel opens the account form in Settings.
- Below 560 px wide, the table keeps Error, Events and Last, and shows the triage and the plan under the title.
- The panel, the notifications, the triage and the analyses follow the language chosen in Squadron's Settings › Preferences. Needs Squadron 0.86.

## 0.3.1 · 2026-11-27

- Automatic analysis of each new or returning error is now off by default: several people following the same Sentry project would each analyse every error on their own plan. Analyse and plan stays on each error.

## 0.3.0 · 2026-11-27

- The list shows the total of unresolved errors of the followed projects, and sorts by last seen, newest, most events or most users.
- Each error shows its events, its age and its users, with Resolve and Ignore on its right, and its detail on a click: events, users, first and last seen with dates, status, level, project.
- Check boxes select errors, or all of them, to resolve, ignore or merge at once; merging needs two errors of one Sentry project and a second click.
- A triage group's button now ticks its errors, to merge them from the selection.

## 0.2.0 · 2026-11-27

- Triage by Haiku: issues of one project with the same cause grouped, with **Merge in Sentry**.
- Issues with nothing to fix (a deployment, a local environment, a test) set aside with their reason, to resolve or ignore one by one or all at once; they get no automatic analysis.
- **Not seen for [n] days › List**: the unresolved issues with no event for that many days, the number kept per project, to resolve when you choose.
- The analysis now writes a diagnosis, a numbered plan and what to check. **Analyse and plan** runs it on any issue when automatic analysis is off.
- **Fix with an agent** asks the agent to show its plan and wait for your go-ahead before changing any file.
- Merging and resolving all ask for a second click.

## 0.1.0 · 2026-11-24

- First version: the unresolved Sentry errors of the projects you follow, in a panel next to your agents.
- Each new or returning error brings a notification and a fix proposed by Claude Code, which reads the repository without changing it: a diagnosis, a diff and what to check.
- Fix with an agent opens New agent with the error, the proposal and the stack trace; Resolve and Ignore act on Sentry.
- Agents can read the errors and their stack traces with `sentry_issues` and `sentry_issue`.
