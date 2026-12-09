export type Language = 'da' | 'en' | 'sw'

const summaryKeys = [
  'Freezing', 'Bracing', 'Chilly', 'Cool', 'Mild',
  'Warm', 'Balmy', 'Hot', 'Sweltering', 'Scorching',
] as const

type Summary = typeof summaryKeys[number]

interface Messages {
  language: string
  theme: string
  light: string
  dark: string
  visitAspire: string
  aspireLogo: string
  subtitle: string
  themeStorageError: string
  forecast: string
  temperatureUnit: string
  temperatureUnitSelection: string
  fahrenheit: string
  celsius: string
  loadingForecast: string
  refreshForecast: string
  loading: string
  refresh: string
  loadingData: string
  loadingDataDetail: string
  forecastError: string
  weatherFor: (date: string) => string
  temperature: (value: number, unit: string) => string
  footerNavigation: string
  learnAspire: string
  opensNewTab: string
  viewGithub: string
  summaries: Record<Summary, string>
}

export const messages: Record<Language, Messages> = {
  da: {
    language: 'Sprog',
    theme: 'Tema',
    light: 'Lys',
    dark: 'Mørk',
    visitAspire: 'Besøg Aspires hjemmeside (åbner i en ny fane)',
    aspireLogo: 'Aspire-logo',
    subtitle: 'Moderne udvikling af distribuerede applikationer',
    themeStorageError: 'Temavalget er ikke tilgængeligt i denne browser; ændringer bliver muligvis ikke gemt.',
    forecast: 'Vejrudsigt',
    temperatureUnit: 'Temperaturenhed',
    temperatureUnitSelection: 'Valg af temperaturenhed',
    fahrenheit: 'Fahrenheit',
    celsius: 'Celsius',
    loadingForecast: 'Indlæser vejrudsigten',
    refreshForecast: 'Opdater vejrudsigten',
    loading: 'Indlæser...',
    refresh: 'Opdater',
    loadingData: 'Indlæser vejrdata',
    loadingDataDetail: 'Indlæser vejrudsigtens data...',
    forecastError: 'Vejrudsigten kunne ikke hentes.',
    weatherFor: (date) => `Vejret ${date}`,
    temperature: (value, unit) => `Temperatur: ${value} grader ${unit}`,
    footerNavigation: 'Navigation i sidefod',
    learnAspire: 'Læs mere om Aspire',
    opensNewTab: ' (åbner i en ny fane)',
    viewGithub: 'Se Aspire på GitHub (åbner i en ny fane)',
    summaries: {
      Freezing: 'Frost', Bracing: 'Bidende koldt', Chilly: 'Køligt',
      Cool: 'Svalt', Mild: 'Mildt', Warm: 'Varmt', Balmy: 'Lunt',
      Hot: 'Hedt', Sweltering: 'Trykkende hedt', Scorching: 'Brændende hedt',
    },
  },
  en: {
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    visitAspire: 'Visit Aspire website (opens in new tab)',
    aspireLogo: 'Aspire logo',
    subtitle: 'Modern distributed application development',
    themeStorageError: 'Theme preference is unavailable in this browser; changes may not be saved.',
    forecast: 'Weather Forecast',
    temperatureUnit: 'Temperature unit',
    temperatureUnitSelection: 'Temperature unit selection',
    fahrenheit: 'Fahrenheit',
    celsius: 'Celsius',
    loadingForecast: 'Loading weather forecast',
    refreshForecast: 'Refresh weather forecast',
    loading: 'Loading...',
    refresh: 'Refresh',
    loadingData: 'Loading weather data',
    loadingDataDetail: 'Loading weather forecast data...',
    forecastError: 'Failed to fetch weather forecast.',
    weatherFor: (date) => `Weather for ${date}`,
    temperature: (value, unit) => `Temperature: ${value} degrees ${unit}`,
    footerNavigation: 'Footer navigation',
    learnAspire: 'Learn more about Aspire',
    opensNewTab: ' (opens in new tab)',
    viewGithub: 'View Aspire on GitHub (opens in new tab)',
    summaries: {
      Freezing: 'Freezing', Bracing: 'Bracing', Chilly: 'Chilly',
      Cool: 'Cool', Mild: 'Mild', Warm: 'Warm', Balmy: 'Balmy',
      Hot: 'Hot', Sweltering: 'Sweltering', Scorching: 'Scorching',
    },
  },
  sw: {
    language: 'Lugha',
    theme: 'Mandhari',
    light: 'Angavu',
    dark: 'Giza',
    visitAspire: 'Tembelea tovuti ya Aspire (inafunguliwa kwenye kichupo kipya)',
    aspireLogo: 'Nembo ya Aspire',
    subtitle: 'Utengenezaji wa kisasa wa programu zilizosambazwa',
    themeStorageError: 'Upendeleo wa mandhari haupatikani kwenye kivinjari hiki; huenda mabadiliko yasihifadhiwe.',
    forecast: 'Utabiri wa hali ya hewa',
    temperatureUnit: 'Kipimo cha joto',
    temperatureUnitSelection: 'Chagua kipimo cha joto',
    fahrenheit: 'Fahrenheit',
    celsius: 'Selsiasi',
    loadingForecast: 'Inapakia utabiri wa hali ya hewa',
    refreshForecast: 'Sasisha utabiri wa hali ya hewa',
    loading: 'Inapakia...',
    refresh: 'Sasisha',
    loadingData: 'Inapakia data za hali ya hewa',
    loadingDataDetail: 'Inapakia data za utabiri wa hali ya hewa...',
    forecastError: 'Imeshindikana kupata utabiri wa hali ya hewa.',
    weatherFor: (date) => `Hali ya hewa ${date}`,
    temperature: (value, unit) => `Joto: digrii ${value} ${unit}`,
    footerNavigation: 'Urambazaji wa kijachini',
    learnAspire: 'Pata maelezo zaidi kuhusu Aspire',
    opensNewTab: ' (inafunguliwa kwenye kichupo kipya)',
    viewGithub: 'Tazama Aspire kwenye GitHub (inafunguliwa kwenye kichupo kipya)',
    summaries: {
      Freezing: 'Baridi ya kuganda', Bracing: 'Baridi kali', Chilly: 'Baridi',
      Cool: 'Baridi kiasi', Mild: 'Wastani', Warm: 'Joto', Balmy: 'Joto la kupendeza',
      Hot: 'Joto kali', Sweltering: 'Joto jingi', Scorching: 'Joto kali sana',
    },
  },
}

export function translateSummary(summary: string, language: Language): string {
  const knownSummary = summaryKeys.find((key) => key === summary)
  return knownSummary ? messages[language].summaries[knownSummary] : summary
}
