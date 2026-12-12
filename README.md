# English MF

English MF opens an IELTS Reading practice library with Academic, General Training and Basic tests from [Engnovate](https://engnovate.com/ielts-reading-tests/). Students can search by title, filter by series or test type, and complete timed practice on desktop or mobile. Progress and results stay in their browser. Results show which questions can be checked against published answer keys.

Open the published site or serve the repository over HTTP for local development. The library loads its catalog from `reading/catalog.json` and fetches an individual test only when the student opens it.

Assigned tests are available at `#assigned`. Teachers can create tests and grade student writing at `#teacher`. The original built-in demo is retired. A copy already stored in a browser remains available for its existing attempts.

`ocr/eng.traineddata.gz` is the English language data for the text recognition used by the PDF import (from the npm package @tesseract.js-data/eng, MIT; Tesseract data, Apache 2.0). It ships with the site because the page cannot download it from other sites.

## Shared storage on the teacher's Google account

Without storage, tests and answers stay in the browser where they were made. With storage, everything lives
in the Drive folder "English MF data" of the teacher's own Google account, and every student's browser works with it.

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
