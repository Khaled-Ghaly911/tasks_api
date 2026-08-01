# VeeLion Backend Assessment - Code Review

## Overview

Here is a full code review of the Task Management System. I've broken down what works well, what needed fixing, and how the new features were added. This MD file is a rewrite of my side notes for this assessment.

- **Note:** the full solution is in the development branch. I assumed the app is in production.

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
- **What's wrong:** Validation logic lived inside the controllers and services, and the activity module had no validation at all.
- **Why it's a problem:** Controllers should only move data and services should only handle business rules. Mixing validation into both layers spreads a single concern across the codebase, makes it harder to know where to look when a rule changes, and left the activity endpoints accepting completely unchecked input.
- **How to improve it:** Introduced **Zod** for schema validation and created a global `validate` middleware, so validation now happens cleanly at the router level, before the request ever reaches the controller. *(Fixed)*

#### 2. Duplicate Code in Activity Service
- **What's wrong:** There were two identical functions for reading the activity JSON file.
- **Why it's a problem:** Duplicated logic violates DRY — any future fix or change has to be made in two places, and it's easy for the copies to drift apart and cause inconsistent behavior.
- **How to improve it:** Combined them into a single, reusable function shared across the module. *(Fixed)*

#### 3. Not Using the ID Generator
- **What's wrong:** The activity service was generating IDs from a timestamp instead of using the shared `createId` utility.
- **Why it's a problem:** Timestamp-based IDs aren't guaranteed unique — if two activities are created in the same millisecond, their IDs collide, risking overwritten or lost records.
- **How to improve it:** Updated the activity service to use `createId()`, matching the approach already used elsewhere in the app. *(Fixed)*

#### 4. Inconsistent Naming Conventions
- **What's wrong:** The Activity controller used names like `getActivities` and `addActivity`, while the Tasks controller used `listTasks` and `createTask`. A file path variable was also named like a global constant (`TASKS_FILE_PATH`).
- **Why it's a problem:** Inconsistent naming makes the codebase harder to predict and navigate — developers can't rely on a shared vocabulary across modules, which slows down onboarding and increases the chance of mistakes.
- **How to improve it:** Standardized naming across modules; the activity methods are now `listActivities` and `createActivity`. *(Fixed)*

#### 5. Misplaced Validator File
- **What's wrong:** `taskValidator.js` lived inside the `utils/` folder.
- **Why it's a problem:** `utils/` should only hold generic, reusable helpers. Putting domain-specific validation rules there blurs the folder's purpose and makes it harder to find domain logic later as the app grows.
- **How to improve it:** Deleted it and replaced it with clean Zod schemas inside a dedicated `schemas/` folder. *(Fixed)*

#### 6. Inconsistent Response Shapes *(Not Changed)*
- **What's wrong:** Tasks return data wrapped in `{ data: ... }`, but activities return the data directly.
- **Why it's a problem:** Inconsistent response envelopes force frontend and mobile teams to special-case each endpoint, which adds friction and increases the risk of integration bugs.
- **How to improve it:** Standardize on one response envelope across all endpoints. Since the assessment assumes the app is already in production, this should be treated as a coordinated, versioned release (e.g. add the wrapper behind a new API version, or migrate consumers gradually) rather than a silent breaking change. Left as a documented known issue for now.

#### 7. URL Singular *(Not Changed)*
- **What's wrong:** The activity route is registered as `/activity` instead of the plural `/activities`.
- **Why it's a problem:** It breaks RESTful naming consistency with the rest of the API (tasks routes are plural), which can confuse API consumers and makes the API surface feel unpredictable.
- **How to improve it:** Rename the route to `/activities` in a coordinated release with the frontend and mobile teams — for example, support both routes temporarily or version the endpoint to avoid breaking existing clients. Left as-is for this assessment since the app is assumed to be in production.

---

### Performance

#### 8. Synchronous File Operations
- **What's wrong:** The activity service was using `fs.readFileSync` and `fs.writeFileSync`.
- **Why it's a problem:** Synchronous file operations block Node's single event loop — while one request is reading or writing the file, every other incoming request stalls, which hurts throughput and responsiveness under load.
- **How to improve it:** Refactored the activity service to use the async `jsonStore.js` utility (`await readJsonArray` / `await writeJsonArray`), the same pattern already used by the tasks service, making the app non-blocking. *(Fixed)*

---

### Security

#### 9. Strict Payload Checking
- **What's wrong:** Without validation, a user could send arbitrary data to the Activity API and have it saved as-is.
- **Why it's a problem:** Unvalidated input is a security and data-integrity risk — unexpected fields can pollute stored records, enable unintended behavior, or be exploited depending on how the data is later used.
- **How to improve it:** Added Zod schemas using `.strict()`, so any request with a field that isn't expected is automatically rejected with a `400 Bad Request`. *(Fixed)*

---

## New Feature: Reports Module (`GET /reports/tasks-summary`)

I added a brand new `reports` module that follows the exact same clean architecture as the rest of the app.

### Solving the "In-Progress" Challenge
The new report required a count of `todo`, `in-progress`, and `done` tasks. However, the existing JSON data only stores a true/false `completed` field.

Instead of writing a complex migration script to change the database schema, I used a workaround based on timestamps:
- If `completed` is true → **done**
- If `completed` is false, and it has been edited (`updatedAt > createdAt`) → **in-progress**
- If `completed` is false, and it has never been touched (`updatedAt === createdAt`) → **todo**

This fulfills the requirement without breaking any existing production data.
