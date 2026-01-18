import { useState } from 'react'

export default function LocationInput({ userLocation, onLocationChange }) {
  const [manualLat, setManualLat] = useState('')
  const [manualLon, setManualLon] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (manualLat && manualLon) {
      const lat = parseFloat(manualLat)
      const lon = parseFloat(manualLon)
      if (!isNaN(lat) && !isNaN(lon)) {
        onLocationChange(lat, lon)
        setSubmitted(true)
      }
    }
  }

  return (
    <section className="location-section">
      <h2>📍 Tu Ubicación</h2>
      
      {userLocation && (
        <div className="location-display">
          <p><strong>Latitud:</strong> {userLocation.lat.toFixed(4)}</p>
          <p><strong>Longitud:</strong> {userLocation.lon.toFixed(4)}</p>
          <p className="location-note">Ubicación obtenida automáticamente</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="location-form">
        <h3>O ingresa coordenadas manualmente</h3>
        <div className="form-group">
          <label htmlFor="latitude">Latitud:</label>
          <input
            id="latitude"
            type="number"
            step="0.0001"
            placeholder="40.4168"
            value={manualLat}
            onChange={(e) => setManualLat(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="longitude">Longitud:</label>
          <input
            id="longitude"
            type="number"
            step="0.0001"
            placeholder="-3.7038"
            value={manualLon}
            onChange={(e) => setManualLon(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Buscar Gasolineras
        </button>
      </form>

      {submitted && (
        <p className="location-note success">✓ Búsqueda actualizada</p>
      )}
    </section>
  )
}
