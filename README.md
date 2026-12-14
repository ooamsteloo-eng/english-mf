# English MF

Students see one page: the start of the test. They enter their first and last names, choose one of the tests the teacher has opened, type the access code if the test has one, and start. Each student takes a test once. The answers go to the teacher; the student sees no answer key and no mistakes, and sees the band and the number of correct answers only after the teacher releases the result (enter the same name and choose the same test). Copying and pasting are off during the test, and leaving the test page is recorded for the teacher.

The teacher's room opens at the address ending in `#teacher` or with three quick clicks on the logo. There the teacher edits Reading tests from the library or creates new ones, opens a test to students (**Show to students**, only when every question has an answer key), sets an optional access code, and reviews **Student results**: answers, the key, how many times the student left the page, and a button to release the result. Full IELTS tests (Listening, Reading, Writing) are made in the full test editor.

Use **Teacher workspace → Change password** and enter the current password to choose a new one. Its replacement is stored as a password verifier in the current storage.

Without the shared storage (empty `CLOUD_URL`) everything stays in the browser where it was made, so this mode is only for trying the site on one computer.

Open the published site or serve the repository over HTTP for local development. The catalog loads from `reading/catalog.json` and the hosted Reading tests load individually when opened.

## Shared storage on the teacher's Google account

Tests and attempts use the Drive folder "English MF data" of the teacher's own Google account. This lets students access the same assigned tests from their own browsers.

- `apps-script/Code.gs` is the storage: a Google Apps Script web app. The teacher creates it at script.new,
  pastes this file, sets `TEACHER_PASSWORD` in her copy only (the repository keeps `CHANGE-ME`), runs `setup`
  once to allow Drive access, and deploys it as a web app (Execute as: Me, Who has access: Anyone).
- The web app address goes into `CLOUD_URL` in `index.html`. Empty `CLOUD_URL` keeps the old in-browser mode.
- Students get the list of open tests and a test only without answer keys and without the access code;
  the code is checked by the script. Recordings and pictures are sent only for open tests.
  A student's answers are saved there as they go (at once on a section change, otherwise every 15 seconds),
  so the same name continues the test on another computer. A student cannot set a grade or reopen a submitted test.
- The teacher's room checks the password with the script and then reads and writes everything there. Deploy the current script version to enable changes from **Change password**. A changed password is kept as a salted verifier in Script Properties.
  Tests and answers saved in a browser before the storage was switched on can be moved with one button on the Tests page;
  tests from another site address move as files ("Download" there, "Upload a test file" here).
- The folder is not shared. Nothing in it is reachable except through the script.
