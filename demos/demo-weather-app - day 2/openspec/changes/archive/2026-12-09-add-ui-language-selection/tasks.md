# Tasks

## 1. Language selection and content

- [x] 1.1 Add typed Danish, English, and Swahili message catalogs and
  in-memory language state; verify Danish is selected on initial load and
  after reload, and changing language does not issue a forecast request.
- [x] 1.2 Add the segmented native-radio language selector beside the theme
  control using existing styles; verify group naming, arrow-key operation,
  selected state, visible focus, and 44-by-44 targets in both themes and at
  narrow widths.
- [x] 1.3 Localize visible UI copy, accessible names, theme-storage warning,
  and document language; verify each updates immediately in all three
  languages while theme and temperature selection remain unchanged.
- [x] 1.4 Update durable language requirements and the architecture overview;
  verify they describe the Danish default, session-only choice, frontend
  localization, and unchanged API and theme persistence.

## 2. Forecast and status localization

- [x] 2.1 Translate all ten known server summary values and format dates for
  the chosen locale; verify controlled responses for every summary in all
  languages, an unknown summary, and unchanged date and temperature values.
- [x] 2.2 Represent forecast failures so localized messages and HTTP status
  details can be rendered from the current language; verify controlled
  loading, HTTP failure, and network failure states before and after language
  switches, with diagnostics retained and no success-shaped fallback.

## 3. Integration verification

- [x] 3.1 With controlled forecast responses, verify switching languages does
  not reload or refetch, refresh still works, unit and theme selections remain
  active, the relative API response shape is unchanged, and existing theme
  persistence still works after reload.
- [x] 3.2 Run `npm run lint --prefix frontend` and
  `npm run build --prefix frontend`; record results and address failures caused
  by the change.
