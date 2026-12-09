import { useState, useEffect, useLayoutEffect } from 'react'
import aspireLogo from '/Aspire.png'
import { messages, translateSummary, type Language } from './messages'
import './App.css'

interface WeatherForecast {
  date: string
  temperatureC: number
  temperatureF: number
  summary: string
}

type Theme = 'light' | 'dark'

function App() {
  const [weatherData, setWeatherData] = useState<WeatherForecast[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<{ status?: number } | null>(null)
  const [useCelsius, setUseCelsius] = useState(false)
  const [language, setLanguage] = useState<Language>('da')
  const [themePreference, setThemePreference] = useState<{
    theme: Theme
    storageUnavailable: boolean
  }>(() => {
    try {
      const savedTheme = window.localStorage.getItem('weather-app-theme')
      return { theme: savedTheme === 'dark' ? 'dark' : 'light', storageUnavailable: false }
    } catch (err) {
      console.error('Unable to read theme preference:', err)
      return { theme: 'light', storageUnavailable: true }
    }
  })
  const { theme, storageUnavailable } = themePreference
  const text = messages[language]

  useLayoutEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const selectTheme = (nextTheme: Theme) => {
    try {
      window.localStorage.setItem('weather-app-theme', nextTheme)
      setThemePreference({ theme: nextTheme, storageUnavailable: false })
    } catch (err) {
      console.error('Unable to persist theme preference:', err)
      setThemePreference({ theme: nextTheme, storageUnavailable: true })
    }
  }

  const fetchWeatherForecast = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/weatherforecast')
      
      if (!response.ok) {
        setError({ status: response.status })
        console.error('Error fetching weather forecast:', `HTTP status ${response.status}`)
        return
      }
      
      const data: WeatherForecast[] = await response.json()
      setWeatherData(data)
    } catch (err) {
      setError({})
      console.error('Error fetching weather forecast:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeatherForecast()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(language, {
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="theme-control">
          <fieldset className="toggle-switch theme-toggle language-toggle">
            <legend className="visually-hidden">{text.language}</legend>
            {([
              ['da', 'Dansk'],
              ['en', 'English'],
              ['sw', 'Kiswahili'],
            ] as const).map(([value, name]) => (
              <label className="toggle-option" key={value}>
                <input
                  className="visually-hidden"
                  type="radio"
                  name="language"
                  value={value}
                  checked={language === value}
                  onChange={() => setLanguage(value)}
                />
                <span lang={value}>{name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="toggle-switch theme-toggle">
            <legend className="visually-hidden">{text.theme}</legend>
            <label className="toggle-option">
              <input
                className="visually-hidden"
                type="radio"
                name="theme"
                value="light"
                checked={theme === 'light'}
                onChange={() => selectTheme('light')}
              />
              <span>{text.light}</span>
            </label>
            <label className="toggle-option">
              <input
                className="visually-hidden"
                type="radio"
                name="theme"
                value="dark"
                checked={theme === 'dark'}
                onChange={() => selectTheme('dark')}
              />
              <span>{text.dark}</span>
            </label>
          </fieldset>
        </div>
        <a 
          href="https://aspire.dev" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label={text.visitAspire}
          className="logo-link"
        >
          <img src={aspireLogo} className="logo" alt={text.aspireLogo} />
        </a>
        <h1 className="app-title">Aspire Starter</h1>
        <p className="app-subtitle">{text.subtitle}</p>
        {storageUnavailable && (
          <p className="theme-error" role="status">
            {text.themeStorageError}
          </p>
        )}
      </header>

      <main className="main-content">
        <section className="weather-section" aria-labelledby="weather-heading">
          <div className="card">
            <div className="section-header">
              <h2 id="weather-heading" className="section-title">{text.forecast}</h2>
              <div className="header-actions">
                <fieldset className="toggle-switch" aria-label={text.temperatureUnitSelection}>
                  <legend className="visually-hidden">{text.temperatureUnit}</legend>
                  <button 
                    className={`toggle-option ${!useCelsius ? 'active' : ''}`}
                    onClick={() => setUseCelsius(false)}
                    aria-pressed={!useCelsius}
                    type="button"
                  >
                    <span aria-hidden="true">°F</span>
                    <span className="visually-hidden">{text.fahrenheit}</span>
                  </button>
                  <button 
                    className={`toggle-option ${useCelsius ? 'active' : ''}`}
                    onClick={() => setUseCelsius(true)}
                    aria-pressed={useCelsius}
                    type="button"
                  >
                    <span aria-hidden="true">°C</span>
                    <span className="visually-hidden">{text.celsius}</span>
                  </button>
                </fieldset>
                <button 
                  className="refresh-button"
                  onClick={fetchWeatherForecast} 
                  disabled={loading}
                  aria-label={loading ? text.loadingForecast : text.refreshForecast}
                  type="button"
                >
                  <svg 
                    className={`refresh-icon ${loading ? 'spinning' : ''}`}
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                  </svg>
                  <span>{loading ? text.loading : text.refresh}</span>
                </button>
              </div>
            </div>
            
            {error && (
              <div className="error-message" role="alert" aria-live="polite">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span>{text.forecastError}{error.status !== undefined && ` (HTTP ${error.status})`}</span>
              </div>
            )}
            
            {loading && weatherData.length === 0 && (
              <div className="loading-skeleton" role="status" aria-live="polite" aria-label={text.loadingData}>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="skeleton-row" aria-hidden="true" />
                ))}
                <span className="visually-hidden">{text.loadingDataDetail}</span>
              </div>
            )}
            
            {weatherData.length > 0 && (
              <div className="weather-grid">
                {weatherData.map((forecast, index) => (
                  <article key={index} className="weather-card" aria-label={text.weatherFor(formatDate(forecast.date))}>
                    <h3 className="weather-date">
                      <time dateTime={forecast.date}>{formatDate(forecast.date)}</time>
                    </h3>
                    <p className="weather-summary">{translateSummary(forecast.summary, language)}</p>
                    <div className="weather-temps" aria-label={text.temperature(useCelsius ? forecast.temperatureC : forecast.temperatureF, useCelsius ? text.celsius : text.fahrenheit)}>
                      <div className="temp-group">
                        <span className="temp-value" aria-hidden="true">
                          {useCelsius ? forecast.temperatureC : forecast.temperatureF}°
                        </span>
                        <span className="temp-unit" aria-hidden="true">{useCelsius ? text.celsius : text.fahrenheit}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <nav aria-label={text.footerNavigation}>
          <a href="https://aspire.dev" target="_blank" rel="noopener noreferrer">
            {text.learnAspire}<span className="visually-hidden">{text.opensNewTab}</span>
          </a>
          <a 
            href="https://github.com/dotnet/aspire" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
            aria-label={text.viewGithub}
          >
            <img src="/github.svg" alt="" width="24" height="24" aria-hidden="true" />
            <span className="visually-hidden">GitHub</span>
          </a>
        </nav>
      </footer>
    </div>
  )
}

export default App
