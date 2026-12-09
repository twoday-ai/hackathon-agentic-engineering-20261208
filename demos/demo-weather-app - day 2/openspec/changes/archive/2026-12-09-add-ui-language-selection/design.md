# Design

## Context

See `proposal.md` for motivation. `App.tsx` currently renders English text,
formats dates with the browser locale, stores theme in localStorage, and
displays server-provided English summaries. `Program.cs` generates ten known
summary strings. `index.html` currently declares English. No frontend test
runner is configured.

## Goals / Non-Goals

**Goals:**

- Add a maintainable, type-safe frontend localization pattern without changing
  the server contract.
- Make switching immediate across static, dynamic, and accessible text while
  maintaining existing interaction state.

**Non-Goals:**

- Persist or negotiate the language; change the backend, output cache, or
  weather source; introduce an internationalization service or package.

## Decisions

1. **Keep a typed, in-memory language state and local message catalogs.**
   Initialize to `da` on each mount and keep complete Danish, English, and
   Swahili catalogs, including interpolated accessible labels. Render from the
   current catalog rather than storing translated messages in state, so an
   existing error or loading state changes language immediately. Set the
   document's `lang` to the active language, with Danish in the initial HTML.
   Local catalogs avoid a dependency and network calls; persistence and
   browser-language detection conflict with the selected reset behavior.
2. **Reuse the theme control's visual and semantic pattern.** Use a fieldset,
   legend, and native radio inputs with `.toggle-switch` and `.toggle-option`
   styling, using readable language names. Place the control with the theme
   control and adapt the header layout at narrow widths. Native radio semantics
   give keyboard selection and exposed state without a custom widget.
3. **Translate known summaries at presentation time.** Map the ten strings
   emitted by `Program.cs` to catalog entries; retain an unknown string
   verbatim instead of inventing a translation. Format dates using the active
   locale (`da`, `en`, or `sw`) and the existing date interpretation. Retain
   the original data and use the relative `/api/weatherforecast` endpoint.
   Server localization would change caching and the API boundary.
4. **Represent failures as state, not translated exception strings.** Keep
   enough structured failure information to render a localized failure message
   and HTTP status where available; log the underlying error as today. Do not
   expose arbitrary browser exception messages as untranslated UI or present a
   failed request as success. Translate the existing theme-storage warning.

## Risks / Trade-offs

- [Catalogs or server summary list drift] -> Keep catalog keys typed and
  verify all ten known summaries in each language; preserve unknown summaries.
- [Translation quality or truncation] -> Review Danish, English, and Swahili
  copy in context and check both themes and narrow viewports.
- [Limited automated coverage] -> Use deterministic browser verification with
  controlled responses; no new test infrastructure is within scope.
- [Changed failure text] -> Preserve visible failure state and status details
  and retain console diagnostics; do not silently fall back to forecast data.

## Migration Plan

Deploy with the existing frontend build and hosting flow; there is no data
migration. Reverting the frontend restores the original English interface
without changing stored theme preferences or the API.
