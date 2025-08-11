export default function SearchForm({ 
  value, 
  setValue, 
  units, 
  setUnits, 
  onSearch, 
  onSave, 
  onUseLocation, 
  loading 
}) {
  return (
    <div className="search-form">
      <div className="search-input-group">
        <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          className="search-input"
          placeholder="Enter city, ZIP code, or landmark..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && onSearch()}
        />
      </div>

      <div className="controls-row">
        <div className="unit-selector">
          <select 
            className="unit-select"
            value={units} 
            onChange={(e) => setUnits(e.target.value)}
          >
            <option value="metric">🌡️ Metric (°C, m/s)</option>
            <option value="imperial">🌡️ Imperial (°F, mph)</option>
            <option value="standard">🌡️ Standard (K, m/s)</option>
          </select>
          <div className="unit-arrow">▼</div>
        </div>

        <div className="action-buttons">
          <button 
            disabled={loading} 
            onClick={onSearch} 
            className="btn btn-primary"
          >
            🔍 {loading ? 'Searching...' : 'Search Weather'}
          </button>
          
          <button 
            disabled={loading} 
            onClick={onSave} 
            className="btn btn-success"
          >
            💾 Save
          </button>
          
          <button 
            disabled={loading} 
            onClick={onUseLocation} 
            className="btn btn-purple"
          >
            📍 My Location
          </button>
        </div>
      </div>
    </div>
  );
}
