# Study Master — Phase 9 Release Candidate

A personal installable PWA study workspace. Phase 5 adds detailed progress analytics and a local export/restore backup tool on top of the Phase 4 practice test system.

## Included
- Dashboard, task list, timetable and study notes
- YouTube links using the official embedded player
- User-owned/imported offline video files
- Local PDF library and focus timer
- Dark/light theme and PWA installation foundation
- MCQ question creator with four options and correct answer
- Practice test using saved questions, previous/next navigation and submit flow
- Score, correct/incorrect/unanswered counts, and answer-by-answer review
- Incorrect-answer notebook; mark an item reviewed when ready
- Best/latest test score, planned study hours, task completion, question-bank and revision analytics
- Export/restore backup for local study data; optional inclusion of imported PDFs and personal offline videos
- Test history and average score in Progress

## Backup notes
- Backups are JSON files generated locally in your browser. No data is uploaded.
- Include media only when needed; backups containing videos/PDFs can be very large and may need substantial free phone storage and memory.
- Restore replaces current app records. Make a backup of the current device before restoring.
- Browser storage limitations still apply; keep original copies of important files.

## Important notes
- **No AI feature is included in this phase.** AI can be considered later only when requested.
- Study data, MCQs, test history, PDFs and personal videos are stored locally in the browser/device. There is no account, cloud sync or automatic backup. Clearing browser data may erase local records.
- Keep original copies of important videos and PDFs.
- YouTube playback, ads and account benefits are controlled by YouTube. This app does not download or extract YouTube streams.
- Offline video storage depends on browser/device quota and may fail for very large files.
- The focus timer runs while the app is open; background alarms are not guaranteed.

## Run / publish
Upload the contents of this folder to the root of a GitHub Pages repository (or a static HTTPS host). Open the published HTTPS URL in Android Chrome and use the browser's Install/Add to Home Screen option when available.

## Validation
JavaScript syntax and archive integrity were checked for this package. Full end-to-end testing on a range of Android devices and browsers is still required before calling it production-ready.


## Phase 6 additions
- Daily goals for completed study minutes and checked-off tasks.
- Monthly calendar with session markers, month navigation and date filtering.
- Mark timetable sessions as completed; completed session minutes feed weekly and monthly totals.
- Existing data remains in the same local storage keys. The new goal settings use `studyMasterGoalsV1`.
- No AI feature is included.

Note: browser notifications/reminders are not enabled in this phase. Calendar entries are in-app planning indicators, not device alarm notifications.


## Phase 7 additions
- Settings page with dark/light theme selection and preference reset (study records are preserved).
- Optional daily browser notification reminder. Reminder checks run while the app page is open; closed-app/background delivery is not guaranteed without a push-notification service.
- App status check reports secure-context and service-worker registration state.
- AI remains excluded.


## Phase 8 — mobile polish and maintenance
- Improved small-screen navigation overflow and visible keyboard focus.
- Added storage usage/quota diagnostics and an optional persistent-storage request. Browser approval is not guaranteed.
- Added a service-worker update check. The app still needs to be hosted over HTTPS for normal PWA installation and offline operation.
- Bumped the service-worker cache to v8 and added the Phase 8 script to precaching.
- No AI features were added.

Storage estimates are browser-reported and may be approximate. They do not include a guarantee that the browser will retain every imported media file indefinitely. Keep independent backups of important PDFs and videos.


## Phase 9 — final package QA
- Rechecked JavaScript syntax for every application script with Node.js.
- Parsed the main HTML and checked for duplicate element IDs.
- Verified every JavaScript file referenced by the HTML exists in the package.
- Updated the service-worker cache version to v9 so browsers can fetch this release's assets.
- Added a release QA report documenting what was and was not tested.
- No AI feature has been added.

This is a static package-level check, not a full browser/device test. Before relying on it, publish over HTTPS and test install, offline reload, imported PDF/video playback, backup/restore, reminders, and test submission on the target Android phone.


## Phase 10 — Android release preparation
- Added an Android Chrome installation and GitHub Pages publishing guide.
- Added a field-test checklist for real-device verification.
- No app runtime code was changed in this documentation-focused phase.
- Physical Android installation and end-to-end tests remain pending until the package is published and tested on the target phone.
