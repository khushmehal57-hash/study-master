# Study Master — Android installation and field-test guide

This guide is for the Phase 9 package. It does not claim that the app has already been installed or tested on a physical phone.

## A. Publish the app with GitHub Pages

1. Download and extract `Study_Master_Phase10_Android_Release.zip`.
2. Open the extracted `study_master` folder.
3. Upload the **contents** of `study_master` (not the enclosing folder) to the root of your GitHub repository. Keep `index.html`, `styles.css`, `app.js`, all other `.js` files, `sw.js`, `manifest.webmanifest`, and `icon.svg` together.
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select your publishing branch (usually `main`) and folder (`/ (root)`), then save.
6. Wait for GitHub Pages to publish. Open the HTTPS Pages address in Chrome on your Android phone.

If the repository is named `username.github.io`, the site is normally at the domain root. For a project repository, GitHub Pages normally adds `/<repository-name>/`. Keep the app files in the published root folder so the relative asset paths continue to work.

## B. Install on Android

1. Open the published HTTPS address in **Google Chrome**.
2. Wait for the page to finish loading once while online.
3. Open Chrome's menu (⋮).
4. Tap **Install app** or **Add to Home screen** (the wording varies by Chrome version).
5. Confirm, then launch Study Master from the home screen.

If the install option does not appear, confirm the site uses HTTPS, reload the page, and check that the manifest and service worker load without errors. Browser install prompts vary by device and browser.

## C. First-use checks

Perform these checks on the actual phone before relying on the app:

- [ ] Dashboard opens and navigation works.
- [ ] Create a task, reload the app, and confirm the task remains.
- [ ] Add a timetable session and mark it complete.
- [ ] Set a daily goal and confirm its progress display.
- [ ] Create a note and import a small PDF; open the PDF.
- [ ] Import a small personal video and play it; close and reopen the app.
- [ ] Add a YouTube URL and confirm official embedded playback works on your network/account.
- [ ] Create a sample MCQ, take a test, submit it, and inspect the result/review.
- [ ] Export a backup. If practical, test restore using sample data only after exporting a fresh backup.
- [ ] Open Settings and inspect storage, reminder permission and app status.
- [ ] While online, open every main page once. Then enable airplane mode and test reload/navigation.

## D. Important limits and data safety

- This is a browser-based installable PWA, not a signed APK from the Play Store.
- Local records and imported files are stored in the browser's device storage. There is no cloud account or automatic cross-device sync. Clearing site/browser data may erase them.
- Keep separate original copies of important PDFs and videos. Export backups regularly and store them somewhere other than the app's own browser storage.
- Large video/PDF imports can exceed available browser storage. Test with small files first.
- Background reminders are not guaranteed when the app is closed; the current reminder check runs while the app page is open.
- YouTube playback is through the official embedded player. The app does not download YouTube streams or remove ads.
- Offline behavior depends on the first successful online load, browser cache/storage policies, and the phone's browser.

## E. Report a test problem

When reporting a problem, include the Android version, browser name/version, the page or feature, what you tapped, what happened, and (if possible) a screenshot. Do not send passwords or private account information.
