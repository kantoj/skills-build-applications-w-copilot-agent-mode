# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Build React routes that use the shared API client, then render accessible loading, empty, success, and error states for each capability.
- Logic tier decision: Keep Express routes thin and implement API behavior in explicit TypeScript service functions with deliberate 4xx responses for invalid input.
- Data tier decision: Define validated Mongoose models for users, teams, activities, and workouts, with stable seed upserts that preserve unrelated records.
- Activity tracking approach: Validate user and team references and ObjectIds before creating an activity, then compute points and an occurrence timestamp for the stored record.
- Team management approach: Require a team name and mascot, default members to an empty array, and expose linked member IDs in create and list responses.
- Leaderboard approach: Aggregate activity points by team, sort totals from highest to lowest, and assign each team a 1-based rank.
- Workout suggestions approach: Match the user's fitness goal or recent activity pattern to seeded workouts, return an explanatory reason, and use 4xx for unknown emails.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend` - Fails indicate missing Mongoose validation or incorrect seed behavior.
- API command: `npm run test:api --prefix octofit-tracker/backend` - Fails indicate missing routes/services or API response behavior that does not satisfy the contract.
- Frontend command: `npm test --prefix octofit-tracker/frontend` - Fails indicate missing routes, API integration, or accessible loading/empty/error/success states.
- Backend build command: `npm run build --prefix octofit-tracker/backend` - Fails indicate Express, Mongoose, or TypeScript type and build errors.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend` - Fails indicate React, Router, API client, or TypeScript/Vite build errors.
