# English MF

The public site uses GitHub Pages. The teacher signs in at #teacher with the existing classroom password. Students open an assigned link or choose independent practice. See guide.html for the teacher workflow.

## Storage installation and upgrade

1. Back up your Apps Script source and the private classroom folder. In the existing Student submissions project replace Code.gs with apps-script/Code.gs. Preserve the existing script properties and deployment.
2. Run setup as the Drive owner. It uses the EMF_FOLDER_ID script property or the single private folder named English MF data. If there are multiple folders, set the property explicitly. Setup creates tests.json only when absent. It preserves the existing teacher credential. A first installation creates a temporary login in the private folder. Change the password after signing in.
3. Supply the private media_m_readingKeysV3.0 JSON file, assessment-meta-v3.json (timings and multiple-choice groups), and the draft Listening bank through the owner account. Never add either to the published repository. The Reading file maps test IDs to question numbers and arrays of acceptable answers. The student bundles reading/q*.bin are gzipped JSON with blank answer arrays. Keep reading/questions.json, the answer bank, and the question bundles in sync. Existing Git history may contain previously published answers. For confidential testing use new material.
4. In Manage deployments edit the current web app, select a new version and deploy. Execute as owner. Keep the existing student access and URL. A new deployment URL requires updating CLOUD_URL in index.html. Verify the web app responds with version 3 and sign in as teacher before assigning tests.
5. Test start, submit, mark and release using a disposable assignment. Confirm the private work3_ records appear. Legacy attempts_ files are read without modification. New saves use separate work files per student and assigned attempt slot. Do not roll back the server after new submissions without reconciling these files.

## Operations

The teacher dashboard loads attempts from Drive. Test a class-sized group on a staging deployment before relying on it for high-stakes exams. Short locks protect lease creation and release. Cloud limits and sync delays remain possible. An expired lease is reclaimed after 390 seconds. Late reports are flagged for teacher review. Codes do not verify identity. The practice endpoint returns aggregate scores only and excludes active references. Multi-select and missing keys may require manual review.

Keep backups and personal data private. Publish only materials covered by your permissions. Do not put credentials or private Drive exports in Pages.