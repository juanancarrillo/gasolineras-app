import GasStationCard from './GasStationCard'

export default function GasStationList({ stations }) {
  if (stations.length === 0) {
    return (
      <div className="empty-state">
        <p>No se encontraron gasolineras con los filtros seleccionados.</p>
      </div>
    )
  }

  return (
    <section className="stations-list">
      {stations.map((station) => (
        <GasStationCard key={station.idEstacion} station={station} />
      ))}
    </section>
  )
}
