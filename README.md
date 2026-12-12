# English MF

English MF brings IELTS Reading practice and full IELTS mock tests into one catalog. Students open a test, enter their first and last names, and start when ready. **My results** shows saved and finished attempts under that name. Reading results can be filtered by correct, incorrect or unscored questions.

Open **Teacher workspace** to edit a Reading test from the catalog, create a new Reading or full IELTS test, import a PDF, or review **Student results**. Reading tests can be previewed, saved as drafts, shown to students, and hidden again. Use **Delete test** in **Manage tests** or in an editor to remove a Reading or full IELTS test from the catalog. Reading deletions apply to the current browser and preserve its saved attempts and results. A Reading attempt retains the version it started with if the teacher edits the test.

The static GitHub Pages version stores Reading edits, attempts, and results in the browser where they were made. An existing anonymous Reading attempt can be linked to a name when reopened. Full IELTS tests continue to support the optional shared storage below.

Open the published site or serve the repository over HTTP for local development. The catalog loads from `reading/catalog.json` and the hosted Reading tests load individually when opened.

`ocr/eng.traineddata.gz` is the English language data for the text recognition used by the PDF import (from the npm package @tesseract.js-data/eng, MIT; Tesseract data, Apache 2.0). It ships with the site because the page cannot download it from other sites.

## Shared storage on the teacher's Google account

Full IELTS tests and their attempts can use the Drive folder "English MF data" of the teacher's own Google account. This lets students access the same assigned tests from their own browsers.

- `apps-script/Code.gs` is the storage: a Google Apps Script web app. The teacher creates it at script.new,
  pastes this file, sets `TEACHER_PASSWORD` in her copy only (the repository keeps `CHANGE-ME`), runs `setup`
  once to allow Drive access, and deploys it as a web app (Execute as: Me, Who has access: Anyone).
- The web app address goes into `CLOUD_URL` in `index.html`. Empty `CLOUD_URL` keeps the old in-browser mode.
- Students get the list of open tests and a test only without answer keys and without the access code;
  the code is checked by the script. Recordings and pictures are sent only for open tests.
  A student's answers are saved there as they go (at once on a section change, otherwise every 15 seconds),
  so the same name continues the test on another computer. A student cannot set a grade or reopen a submitted test.
- The teacher's room checks the password with the script and then reads and writes everything there.
  Tests and answers saved in a browser before the storage was switched on can be moved with one button on the Tests page;
  tests from another site address move as files ("Download" there, "Upload a test file" here).
- The folder is not shared. Nothing in it is reachable except through the script.
