# CareerConnect Job Application Portal

A client-side Angular practice application demonstrating typed Reactive Forms, built-in and reusable custom validators, nested form groups, conditional validation, and dynamic skill/project form arrays. Submitted applications live in memory only; there is no API, database, or real authentication.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Bootstrap 5 is configured globally through the Angular workspace.

## Routes

- `/home` — portal introduction and application link.
- `/apply` — validated application form, including dynamic skills and project details.
- `/applications` — in-memory application list with name search, job-role filtering, detail links, and deletion.
- `/applications/:id` — applicant details.

Use **Load sample** on the application form to populate a valid sample with `setValue()`. **Patch contact details** demonstrates `patchValue()`, and **Reset form** clears the form and restores its initial skill field.

Passwords and confirmation values are removed before an application is stored. The in-memory list resets when the page is reloaded.

## Verify

```bash
npm run build
npm test -- --watch=false
```
