---
title: How to Build a NBA Game Odds Monitor with Sportmicro
description: A practical walkthrough of a small React and TypeScript client that requests documented basketball odd/even market data and handles loading, empty, and error states.
tags: typescript, api, opensource, basketball
---

# How to Build a NBA Game Odds Monitor with Sportmicro

A sports API demo should do more than make a `fetch` call. Even a small monitor has to account for a slow request, an empty response, an HTTP failure, and data whose shape is not fully specified.

This walkthrough uses the repository's small React + TypeScript example. It requests the documented Sportmicro basketball odd/even odds resource and displays the returned array as JSON. It does not claim to be a full NBA odds dashboard: it has no league selector, bookmaker comparison, automatic refresh, or betting recommendations.

## 1. Start from an endpoint that exists

The basketball OpenAPI reference documents `GET /odds/odd-even` at `https://basketball.sportmicro.com`. It lists optional filters including `match_id`, `is_live`, `offset`, `limit`, and `lang`. For a minimal first request, none are needed:

```ts
const response = await fetch(
  'https://basketball.sportmicro.com/odds/odd-even'
);
```

Using an endpoint and parameters from the supplied reference is a useful discipline. It prevents an example from appearing to work while relying on an invented route. The endpoint returns an array of objects, but its response fields are not described in the reference. That detail determines what a responsible first UI should show.

## 2. Treat JSON as unknown at the boundary

A TypeScript annotation does not validate data arriving over HTTP. This is a false sense of safety:

```ts
const rows = (await response.json()) as OddsRow[];
```

The project instead treats the parsed body as `unknown` and checks what it can reliably establish from the documentation:

```tsx
const data: unknown = await response.json();
if (!Array.isArray(data)) {
  throw new Error('Sportmicro returned an unexpected response format.');
}
setOdds(data);
```

The response check confirms the documented top-level array without guessing property names for each record. When the provider publishes a concrete schema, a follow-up can add field-level types and runtime validation. Until then, rendering the received records as formatted JSON is more honest than presenting made-up labels or silently dropping unfamiliar fields.

## 3. Model the request lifecycle explicitly

In `src/App.tsx`, the request state is represented by three pieces of component state: `odds`, `loading`, and `error`. The effect starts the request when the component mounts, catches HTTP/network/format failures, and clears the loading state in `finally`.

The render branches map those states to separate messages:

- While the request is pending, a status message communicates that work is underway.
- When the request succeeds with an empty array, the page says no odd/even records are available.
- When an exception occurs, an alert includes the error message.
- When records arrive, the page displays the returned JSON.

Keeping these cases distinct helps diagnose data coverage and network issues. An empty array is not the same thing as an unavailable endpoint, and neither should be replaced with sample rows presented as live results.

## 4. Keep credentials out of a browser build

The OpenAPI document supplied for this example declares no security scheme. The current endpoint request therefore does not send a key, and the React client does not read `SPORTMICRO_API_KEY`. The included `.env.example` makes that boundary explicit rather than putting a secret into a Vite variable.

Vite variables intended for browser code are bundled for users to inspect. If an account or future endpoint requires a private credential, do not expose it through a `VITE_` variable. Put the credential in a separately deployed server-side integration and have the browser communicate with that service. This repository does not include that backend, so it does not invent a proxy route or imply that a key is protected in the client.

## 5. Run and inspect it

With Node.js 18+ and npm installed:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. A successful request displays the API's response; a blocked cross-origin request or an unavailable service displays the error state. `npm run build` creates the production frontend in `dist/`, while `npm run test` runs the Vitest component smoke test without contacting the API.

The current test only verifies that the component can render. For a more complete integration boundary, useful next tests would mock `fetch` and cover a valid array, an empty array, a non-OK HTTP response, a network rejection, and a non-array body. These should remain deterministic and offline; real API checks are a separate, optional activity.

## 6. What to add next

A real NBA-focused odds comparison interface would need more than rendering this endpoint's response. A sensible extension would start by adding a documented filter, such as a specific match ID, and would only compare bookmaker selections after confirming the fields actually returned by the API. It should preserve missing values instead of treating them as zero, and it should make any refresh cadence visible and consistent with the endpoint's published update guidance.

Those changes are intentionally future work. The implementation today is a small request-and-display example, not a live scoreboard, normalized odds engine, or betting tool.

## References

- [Sportmicro](https://sportmicro.com)
- [Sportmicro basketball OpenAPI reference](https://docs.sportmicro.com/openapi/basketball.json)
