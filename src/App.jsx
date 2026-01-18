import { useState, useEffect } from 'react'
import './App.css'
import LocationInput from './components/LocationInput'
import GasStationList from './components/GasStationList'
import FilterPanel from './components/FilterPanel'

function App() {
  const [userLocation, setUserLocation] = useState(null)
  const [gasStations, setGasStations] = useState([])
  const [filteredStations, setFilteredStations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    company: '',
    fuelType: '',
    maxDistance: 15
  })
  const [companies, setCompanies] = useState([])

  const API_URL =
    'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/'

  // Obtener geolocalización automática
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          })
        },
        (error) => {
          console.log('Geolocalización no disponible:', error)
        }
      )
    }
  }, [])

  // Obtener gasolineras cuando hay ubicación
  useEffect(() => {
    if (userLocation) {
      fetchGasStations(userLocation.lat, userLocation.lon)
    }
  }, [userLocation])

  // Aplicar filtros
  useEffect(() => {
    let filtered = gasStations

    if (filters.company) {
      filtered = filtered.filter((station) =>
        station.amenities?.toLowerCase().includes(filters.company.toLowerCase())
      )
    }

    if (filters.fuelType) {
      filtered = filtered.filter((station) => {
        const prices = station.products || []
        return prices.some((p) =>
          p.nombre?.toLowerCase().includes(filters.fuelType.toLowerCase())
        )
      })
    }

    if (filters.maxDistance) {
      filtered = filtered.filter((station) => station.distance <= filters.maxDistance)
    }

    setFilteredStations(filtered)
  }, [gasStations, filters])

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLon = ((lon2 - lon1) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return Math.round(R * c * 100) / 100
  }

  const fetchGasStations = async (lat, lon) => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(API_URL, { headers: { Accept: 'application/json' } })
      const data = await res.json()

      const stationsFromApi = (data.ListaEESSPrecio || []).map((e, index) => ({
        idEstacion: e.IDEESS || index,

        nombre: e['Rótulo'] || e.Rotulo || e.RazonSocial || 'No disponible',

        direccion: e['Dirección'] || e.Direccion || '',

        municipio: e.Municipio || '',
        provincia: e.Provincia || '',

        latitud: String(e.Latitud || '').replace(',', '.'),
        longitud: String(e['Longitud (WGS84)'] || '').replace(',', '.'),

        horario: e.Horario || 'No disponible',

        amenities: e['Rótulo'] || e.Rotulo || e.RazonSocial || 'No disponible',

        products: [
          {
            id: 1,
            nombre: 'Gasolina 95',
            precio: String(e['Precio Gasolina 95 E5'] || '').replace(',', '.')
          },
          {
            id: 2,
            nombre: 'Gasolina 98',
            precio: String(e['Precio Gasolina 98 E5'] || '').replace(',', '.')
          },
          {
            id: 3,
            nombre: 'Diésel',
            precio: String(e['Precio Gasoleo A'] || '').replace(',', '.')
          }
        ].filter((p) => p.precio)
      }))

      const stationsWithDistance = stationsFromApi
        .filter((s) => s.latitud && s.longitud)
        .map((station) => ({
          ...station,
          distance: calculateDistance(
            lat,
            lon,
            parseFloat(station.latitud),
            parseFloat(station.longitud)
          )
        }))

      stationsWithDistance.sort((a, b) => a.distance - b.distance)
      setGasStations(stationsWithDistance)

      const uniqueCompanies = [
        ...new Set(stationsWithDistance.map((s) => s.amenities).filter(Boolean))
      ]
      setCompanies(uniqueCompanies)
    } catch (err) {
      setError('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleManualLocation = (lat, lon) => {
    setUserLocation({ lat, lon })
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>⛽ Buscador de Gasolineras</h1>
        <p>Encuentra las gasolineras más cercanas a tu ubicación</p>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="left-panel">
            <LocationInput
              userLocation={userLocation}
              onLocationChange={handleManualLocation}
            />

            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              companies={companies}
            />
          </div>

          <div className="right-panel">
            {error && <div className="error-message">{error}</div>}
            {loading && <div className="loading">Cargando gasolineras...</div>}
            {!loading && !error && (
              <>
                <div className="results-info">
                  Mostrando {filteredStations.length} de {gasStations.length} gasolineras
                </div>
                <GasStationList stations={filteredStations} />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App