import { useState, useEffect } from "react";
import { api } from "../api/client.js";
import { WeatherCard, ForecastList } from "../components/WeatherCard.jsx";

export default function SavedPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editNote, setEditNote] = useState("");

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/weather");
      setRecords(data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load saved weather");
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (id) => {
    if (!confirm("Delete this saved weather record?")) return;
    try {
      await api.delete(`/weather/${id}`);
      setRecords(records.filter(r => r._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to delete record");
    }
  };

  const updateNote = async (id) => {
    try {
      await api.patch(`/weather/${id}`, { notes: editNote });
      setRecords(records.map(r => 
        r._id === id ? { ...r, notes: editNote } : r
      ));
      setEditingId(null);
      setEditNote("");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to update note");
    }
  };

  const exportData = async (format) => {
    try {
      const response = await api.get(`/export/${format}`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = `weather-data.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert(`Failed to export ${format.toUpperCase()}`);
    }
  };

  const formatCoords = (lat, lon) => {
    if (typeof lat !== 'number' || typeof lon !== 'number') return null;
    return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="loading-spinner"><div className="spinner"></div></div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{textAlign: 'left'}}>
        <h1 className="page-title" style={{fontSize: '2.25rem'}}>Saved Weather Records</h1>
        <p className="page-subtitle" style={{maxWidth: '640px', textAlign: 'left'}}>
          View and manage your saved weather searches
        </p>
      </div>

      {/* Export Buttons */}
      {records.length > 0 && (
        <div className="section-card" style={{marginBottom: '1.25rem'}}>
          <div className="card-title">Export Data</div>
          <div className="export-bar">
            <button onClick={() => exportData('json')} className="btn btn-primary">📄 Export JSON</button>
            <button onClick={() => exportData('csv')} className="btn btn-success">📊 Export CSV</button>
            <button onClick={() => exportData('pdf')} className="btn btn-purple">📋 Export PDF</button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      {/* Records List */}
      {records.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3 className="empty-title">No saved weather records yet</h3>
          <p className="empty-text">Search for weather on the home page and save your results to see them here.</p>
        </div>
      ) : (
        <div className="grid" style={{gap: '1.25rem'}}>
          {records.map((record) => {
            const placeName = record.resolvedName || record.location || record.locationQuery || formatCoords(record.latitude, record.longitude) || 'Unknown location';
            return (
              <div key={record._id} className="section-card">
                {/* Record Header */}
                <div className="row-between" style={{marginBottom: '.75rem'}}>
                  <div>
                    <div className="card-title" style={{marginBottom: '.15rem'}}>{placeName}</div>
                    <div className="meta">
                      {new Date(record.createdAt).toLocaleDateString('en-US', {
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                  </div>
                  <div className="row-between" style={{gap: '.5rem'}}>
                    <button
                      onClick={() => { setEditingId(record._id); setEditNote(record.notes || ""); }}
                      className="icon-btn"
                      title="Edit note"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteRecord(record._id)}
                      className="danger-btn"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>

                {/* Edit Note Form */}
                {editingId === record._id && (
                  <div className="section-card" style={{background: '#eff6ff', borderColor: '#bfdbfe', marginBottom: '.75rem'}}>
                    <textarea
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      placeholder="Add a note about this weather record..."
                      style={{width:'100%', padding:'0.75rem', border:'1px solid #93c5fd', borderRadius:'.6rem'}}
                      rows="3"
                    />
                    <div style={{display:'flex', gap:'.5rem', marginTop:'.6rem'}}>
                      <button onClick={() => updateNote(record._id)} className="btn btn-primary">Save Note</button>
                      <button onClick={() => { setEditingId(null); setEditNote(""); }} className="btn btn-purple" style={{background:'linear-gradient(135deg,#6b7280,#374151)'}}>Cancel</button>
                    </div>
                  </div>
                )}

                {/* Notes Display */}
                {record.notes && editingId !== record._id && (
                  <div className="note-box" style={{marginBottom: '.75rem'}}>
                    {record.notes}
                  </div>
                )}

                {/* Weather Data */}
                <div style={{display:'grid', gap:'1rem'}}>
                  <WeatherCard current={record.snapshot?.current} />
                  <ForecastList forecast={record.snapshot?.forecast} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
