# NBA Game Odds Monitor with Sportmicro API

A small React + TypeScript example that requests basketball odd/even market records from Sportmicro and makes the raw response inspectable in a browser. It demonstrates a documented data request and its loading, empty, and failure states; it is an integration starting point, not a complete odds comparison product.

## What it does (and does not)

- Requests `GET https://basketball.sportmicro.com/odds/odd-even` using the documented Sportmicro basketball API.
- Displays returned JSON, or a clear loading, empty, or unavailable state.
- Uses the endpoint without filters; the API documentation lists optional `match_id`, `is_live`, `offset`, `limit`, and `lang` query parameters for this endpoint.
- Does **not** currently filter NBA fixtures, normalize market records, compare bookmakers, refresh automatically, or offer betting advice. The documentation describes the response as an array of objects without defining a stable field schema, so the UI deliberately avoids assuming one.

## Requirements

- Node.js 18 or newer and npm.
- A browser with access to the network and the Sportmicro basketball API.

## Install and run

```bash
npm install
cp .env.example .env
npm run dev
```

Vite prints a local URL to open. The current client does not read `.env`: the supplied Sportmicro OpenAPI document declares no authentication scheme, and this browser-only example does not transmit an API key. **Do not put a private key in a `VITE_` variable or other browser bundle.** If your account requires credentials, use a separately deployed server-side integration rather than exposing them in this client. See [Sportmicro](https://sportmicro.com) and confirm your account's access requirements.

## Commands

```bash
npm run dev    # local development server
npm run lint   # ESLint
npm run build  # production assets in dist/
npm run serve  # preview the production build
npm run test   # Vitest component smoke test
```

Tests run offline and do not require Sportmicro access or credentials. The monitor itself needs network access to fetch data; CORS or endpoint availability restrictions will appear as an unavailable state.

## Structure

```text
src/
  App.tsx          # request lifecycle and response display
  App.test.tsx     # component render smoke test
  setupTests.ts    # Vitest / jest-dom setup
  main.tsx         # React entry point
  index.css        # application styles
vite.config.ts     # Vite and Vitest configuration
```

## API reference and limits

The request uses the documented [Sportmicro basketball API](https://docs.sportmicro.com/openapi/basketball.json). The response schema for this endpoint is documented only as an array of objects, so the application presents records as JSON instead of inventing field names. The API's odd/even market may return no records for the current coverage or availability; this is shown as an empty result, not fabricated data. A browser request also depends on the API permitting the cross-origin request.

## Contributing

Issues and focused pull requests are welcome. Please keep endpoint paths and parameters within the published documentation, avoid committing credentials, and add deterministic tests that do not require live API access.

## License

MIT. See [LICENSE](LICENSE).

Powered by [Sportmicro](https://sportmicro.com).
