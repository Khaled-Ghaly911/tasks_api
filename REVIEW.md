# VeeLion Backend Assessment - Code Review

## Overview

Here is a full code review of the Task Management System. I've broken down what works well, what needed fixing, and how the new features were added, this MD file is a rewrite for my side notes for this assessment.

---

## What Works Well (Strengths)

- **Clean Architecture:** The app uses a nice modular monolith pattern (`tasks` and `activity` are separate folders). This keeps things organized and easy to navigate.
- **Shared Utilities:** Tools like `httpError.js`, `id.js`, and `jsonStore.js` are in a shared `src/utils/` folder. This prevents code duplication.
- **Global Error Handling:** The `errorHandler.js` middleware handles errors for the whole app automatically.
- **Clear Naming:** File names like `tasks.service.js` make it immediately clear what the file does.
- **Security-First Approach:** The original `taskValidator.js` used a smart whitelist approach (`ALLOWED_FIELDS`) to reject unexpected data.

---

## Areas for Improvement (Issues Found & Fixed)

### Code Quality & Maintainability

#### 1. Validation in the Wrong Place
- **The Problem:** Validation logic was inside the controllers and services, and the activity module didn't have any validation at all. Controllers should only move data, and services should only handle business rules.
- **The Fix:** I introduced **Zod** for schema validation and created a global `validate` middleware. Now, validation happens cleanly at the router level before it even reaches the controller.

#### 2. Duplicate Code in Activity Service
- **The Problem:** There were two identical functions for reading the activity JSON file.
- **The Fix:** I combined them into a single, reusable function.

#### 3. Not Using the ID Generator
- **The Problem:** The activity service was using a timestamp for its ID instead of the shared `createId` utility. If two activities were created in the exact same millisecond, they would conflict.
- **The Fix:** Updated the activity service to use `createId()`.

#### 4. Inconsistent Naming Conventions
- **The Problem:** The Activity controller used names like `getActivities` and `addActivity`, while the Tasks controller used `listTasks` and `createTask`. Also, a file path variable was named like a global constant (`TASKS_FILE_PATH`).
- **The Fix:** Standardized all naming. The activity methods are now `listActivities` and `createActivity`.

#### 5. Misplaced Validator File
- **The Problem:** `taskValidator.js` was inside the `utils/` folder, which should only be for generic helpers, not domain-specific rules.
- **The Fix:** Deleted it and replaced it with clean Zod schemas inside a dedicated `schemas/` folder.

#### 6. Inconsistent Response Shapes (Not Changed)
- **The Problem:** Tasks return data wrapped in `{ data: ... }`, but activities return the data directly. This is annoying for frontend teams.
- **Why I left it alone:** The instructions said to assume the code is in production. Changing the response shape would break existing frontend/mobile apps, so I left it as a known issue to be fixed in a coordinated release.

#### 7. URL Singular
- **The Problem:** The activity route was registered as `/activity`.
- **The why:** I let it as it is because the assessment asumed that the project is in the production
and to make it plural noun to follow the RESTful best precticies needs the cooperation with the frontend team and mobile team.
- **The Decision:** I Let it as it is.
 `/activity`.

---

### Performance

#### Synchronous File Operations (Fixed!)
- **The Problem:** The activity service was using `fs.readFileSync` and `fs.writeFileSync`. These synchronous operations block Node.js from handling other requests while the file is being read or written.
- **The Fix:** I refactored the activity service to use the async `jsonStore.js` utility (just like the tasks service). It now uses `await readJsonArray` and `await writeJsonArray`, which makes the app much faster and non-blocking under load.

---

### Security

#### Strict Payload Checking
- **The Problem:** Without validation, a user could send any random data to the Activity API and it would be saved.
- **The Fix:** The new Zod schemas use `.strict()`. If a user sends a field that isn't expected, the API automatically rejects it with a `400 Bad Request`.

---

## New Feature: Reports Module (`GET /reports/tasks-summary`)

I added a brand new `reports` module that follows the exact same clean architecture as the rest of the app.

### Solving the "In-Progress" Challenge
The new report required a count of `todo`, `in-progress`, and `done` tasks. However, the existing JSON data only stores a true/false `completed` field. 

Instead of writing a complex migration script to change the database schema, I used a clever workaround based on the timestamps:
- If `completed` is true **done**
- If `completed` is false, AND it has been edited (`updatedAt > createdAt`) **in-progress**
- If `completed` is false, AND it has never been touched (`updatedAt === createdAt`) **todo**

This perfectly fulfills the requirement without breaking any existing production data!


