export function WeatherCard({ current }) {
  if (!current) return null;
  
  const temp = current.main?.temp;
  const feels = current.main?.feels_like;
  const desc = current.weather?.[0]?.description;
  
  // Get weather icon based on description
  const getWeatherIcon = (description) => {
    const desc = description?.toLowerCase() || '';
    if (desc.includes('clear')) return '☀️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('thunder')) return '⛈️';
    if (desc.includes('fog') || desc.includes('mist')) return '🌫️';
    return '🌤️';
  };
  
  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="weather-main">
          <div className="weather-icon">
            {getWeatherIcon(desc)}
          </div>
          <div className="weather-info">
            <h2>{temp !== null ? `${Math.round(temp)}°` : 'N/A'}</h2>
            <div className="weather-description">
              {desc || 'Unknown conditions'}
            </div>
            {feels !== null && (
              <div className="weather-feels">
                Feels like {Math.round(feels)}°
              </div>
            )}
          </div>
        </div>
        
        <div className="weather-current">
          <div className="weather-current-temp">
            {temp !== null ? `${Math.round(temp)}°` : 'N/A'}
          </div>
          <div className="weather-current-label">
            Current
          </div>
        </div>
      </div>
    </div>
  );
}

export function ForecastList({ forecast }) {
  if (!forecast?.list) return null;
  
  return (
    <div className="forecast-section">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.list.slice(0, 9).map((item) => {
          const temp = item.main?.temp;
          const desc = item.weather?.[0]?.description;
          
          const getWeatherIcon = (description) => {
            const desc = description?.toLowerCase() || '';
            if (desc.includes('clear')) return '☀️';
            if (desc.includes('cloud')) return '☁️';
            if (desc.includes('rain')) return '🌧️';
            if (desc.includes('snow')) return '❄️';
            if (desc.includes('thunder')) return '⛈️';
            if (desc.includes('fog') || desc.includes('mist')) return '🌫️';
            return '🌤️';
          };
          
          return (
            <div key={item.dt} className="forecast-item">
              <div className="forecast-date">
                {new Date(item.dt * 1000).toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <div className="forecast-icon">
                {getWeatherIcon(desc)}
              </div>
              <div className="forecast-temp">
                {temp !== null ? `${Math.round(temp)}°` : 'N/A'}
              </div>
              <div className="forecast-desc">
                {desc || 'Unknown'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
