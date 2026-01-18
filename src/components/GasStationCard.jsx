export default function GasStationCard({ station }) {
  console.log('STATION:', station)
  return (
    <article className="station-card">
      <div className="station-header">
        <h3>{station.nombre}</h3>
        <span className="distance-badge">{station.distance} km</span>
      </div>

      <div className="station-info">
        <p>
          <strong>Marca:</strong> {station.amenities || station.nombre || 'No disponible'}
        </p>

        <p>
          <strong>Dirección:</strong> {station.direccion}, {station.municipio} ({station.provincia})
        </p>

        <p>
          <strong>Horario:</strong> {station.horario || 'No disponible'}
        </p>
      </div>

      {station.products && station.products.length > 0 && (
        <div className="station-prices">
          <strong>Precios de Carburantes:</strong>
          <div className="prices-grid">
            {station.products.map((product) => (
              <div key={product.id} className="price-item">
                <span className="fuel-name">{product.nombre}</span>
                <span className="fuel-price">{product.precio}€</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="station-location">
        <a 
          href={`https://www.google.com/maps/?q=${station.latitud},${station.longitud}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-location"
        >
          📍 Ver en Google Maps
        </a>
      </div>
    </article>
  )
}