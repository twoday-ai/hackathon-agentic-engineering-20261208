# Proposal

## Why

The interface currently uses English text and the browser's locale, preventing
users from choosing a consistent language. Danish, English, and Swahili
selection makes the demo usable in those languages.

## What Changes

- Add a three-option language selector using the same segmented radio-control
  pattern as the light/dark theme selector; Danish is selected on each visit.
- Translate interface text, accessible labels, forecast summaries, and dates
  immediately when the language changes, including loading and error states.
- Keep the language choice in memory only; it resets to Danish on reload or a
  later visit. Existing theme persistence remains unchanged.
- Preserve the forecast, refresh, units, and theme interactions in every
  language and update durable requirements and architecture documentation.
- Out of scope: browser-language detection, language persistence, additional
  languages, external translation services, and changes to forecast data.

## Capabilities

### New Capabilities

- `ui-language-selection`: Selecting a language and consistently presenting
  accessible, localized interface and forecast content.

### Modified Capabilities

None. There are no existing main OpenSpec capabilities.

## Impact

- Affects the React frontend, its browser verification, and documentation for
  accepted requirements REQ-UI-001 and REQ-WEATHER-001.
- ADR-0001 governs recording significant architecture decisions; this change
  requires no new runtime topology, provider, or public API decision.
- The relative `/api/weatherforecast` contract, synthetic demo data, Redis
  caching, Aspire boundaries, and browser theme preference remain unchanged.
- No new dependency or automated test infrastructure is planned.
