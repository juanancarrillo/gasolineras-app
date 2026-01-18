export default function FilterPanel({ filters, onFilterChange, companies }) {
  const fuelTypes = ['Gasolina 95', 'Gasolina 98', 'Diésel', 'Diésel+10']

  const handleCompanyChange = (e) => {
    onFilterChange({
      ...filters,
      company: e.target.value
    })
  }

  const handleFuelChange = (e) => {
    onFilterChange({
      ...filters,
      fuelType: e.target.value
    })
  }

  const handleDistanceChange = (e) => {
    onFilterChange({
      ...filters,
      maxDistance: parseInt(e.target.value)
    })
  }

  const handleReset = () => {
    onFilterChange({
      company: '',
      fuelType: '',
      maxDistance: 15
    })
  }

  return (
    <section className="filter-section">
      <h2>🔍 Filtros</h2>

      <div className="filter-group">
        <label htmlFor="company">Empresa Proveedora:</label>
        <select 
          id="company"
          value={filters.company} 
          onChange={handleCompanyChange}
        >
          <option value="">Todas las empresas</option>
          {companies.map((company) => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="fuelType">Tipo de Carburante:</label>
        <select 
          id="fuelType"
          value={filters.fuelType} 
          onChange={handleFuelChange}
        >
          <option value="">Todos los tipos</option>
          {fuelTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="distance">Distancia Máxima: {filters.maxDistance} km</label>
        <input
          id="distance"
          type="range"
          min="1"
          max="50"
          value={filters.maxDistance}
          onChange={handleDistanceChange}
        />
        <div className="distance-labels">
          <span>1 km</span>
          <span>50 km</span>
        </div>
      </div>

      <button onClick={handleReset} className="btn-secondary">
        Limpiar Filtros
      </button>
    </section>
  )
}
