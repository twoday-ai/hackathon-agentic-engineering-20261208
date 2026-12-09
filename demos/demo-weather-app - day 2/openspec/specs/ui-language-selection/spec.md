# ui-language-selection Specification

## Purpose

Enable users to view and navigate the weather demo in Danish, English, or
Swahili while preserving the existing forecast and accessibility behavior.

## Requirements

### Requirement: Language selection
The interface SHALL provide Danish, English, and Swahili as mutually exclusive
choices using the existing theme selector's segmented-control pattern.

#### Scenario: Default on visit
- **WHEN** the application opens or reloads
- **THEN** Danish is selected regardless of browser language or previous selection

#### Scenario: Change language without reload
- **GIVEN** any supported language is selected
- **WHEN** the user selects another supported language
- **THEN** the selected state and displayed language update without a page reload or new forecast request

### Requirement: Accessible language control
The language selector SHALL expose a named group, meaningful option names and
the selected state, and SHALL support keyboard navigation and visible focus.

#### Scenario: Select a language by keyboard
- **WHEN** a keyboard user focuses the language selector and uses arrow keys to select an option
- **THEN** the selection changes, focus remains visible, and assistive technology can identify the selected option

#### Scenario: Use the selector at narrow widths
- **WHEN** the page is displayed at a narrow viewport in either theme
- **THEN** all language choices remain readable and operable without forcing page-wide horizontal scrolling, with pointer targets of at least 44 by 44 CSS pixels

### Requirement: Localized interface content
The interface SHALL present its visible text, accessible names, and status
messages in the selected language, except brand names and external data not
recognized by the application.

#### Scenario: Switch with a forecast visible
- **GIVEN** forecast cards are displayed
- **WHEN** the user changes language
- **THEN** headings, controls, footer text, forecast labels, and accessible names update to that language without changing forecast values or selected units

#### Scenario: Switch during loading or failure
- **GIVEN** a forecast request is loading or has failed, or theme storage is unavailable
- **WHEN** the user changes language
- **THEN** the relevant loading, failure, or storage warning text and accessible announcements are shown in the selected language and failure remains distinguishable from success

#### Scenario: Change document language
- **WHEN** a user selects Danish, English, or Swahili
- **THEN** the document language is respectively `da`, `en`, or `sw` for assistive technology

### Requirement: Localized forecast presentation
The interface SHALL format forecast dates for the selected language and
translate each of the server's known synthetic summary values without changing
the API response.

#### Scenario: Localize known forecasts
- **GIVEN** the API returns any of its ten current synthetic summaries
- **WHEN** the forecast is displayed in a supported language
- **THEN** its summary and date are presented in that language, while its temperatures and underlying date remain unchanged

#### Scenario: Preserve an unknown summary
- **GIVEN** the API returns an unrecognized summary
- **WHEN** a forecast card is displayed
- **THEN** the original summary remains visible rather than being replaced with an invented translation

### Requirement: Existing behavior and boundaries
Language selection SHALL be independent of theme and temperature selection and
SHALL NOT alter the weather API, synthetic data source, or existing theme
preference persistence.

#### Scenario: Preserve controls and stored theme
- **GIVEN** a user has chosen a theme and temperature unit
- **WHEN** the user selects another language and refreshes the forecast
- **THEN** the chosen theme and unit remain active and refresh, loading, and error behavior remain usable

#### Scenario: Preserve the API contract
- **WHEN** a forecast is requested in any selected language
- **THEN** the frontend uses the relative `/api/weatherforecast` endpoint and the response retains `date`, `temperatureC`, `temperatureF`, and `summary`
