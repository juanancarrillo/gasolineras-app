export const GAS_STATIONS = [
  // MADRID
  { idEstacion: '1', nombre: 'GASOLINERA CEPSA - CENTRO', direccion: 'Paseo de la Castellana, 100', municipio: 'Madrid', provincia: 'Madrid', latitud: '40.4465', longitud: '-3.6881', horario: '24 horas', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.389' }] },
  { idEstacion: '2', nombre: 'REPSOL - PLAZA CASTILLA', direccion: 'Avda. de la Castellana, 200', municipio: 'Madrid', provincia: 'Madrid', latitud: '40.4545', longitud: '-3.6900', horario: '06:00-23:00', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.379' }] },
  { idEstacion: '3', nombre: 'CAMPSA - RETIRO', direccion: 'Calle de O\'Donnell, 45', municipio: 'Madrid', provincia: 'Madrid', latitud: '40.4155', longitud: '-3.6836', horario: '07:00-22:00', amenities: 'CAMPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.469' }, { id: 2, nombre: 'Gasolina 98', precio: '1.599' }, { id: 3, nombre: 'Diésel', precio: '1.399' }] },
  
  // SEVILLA
  { idEstacion: '4', nombre: 'REPSOL - SEVILLA CENTRO', direccion: 'Avenida de la Constitución, 50', municipio: 'Sevilla', provincia: 'Sevilla', latitud: '37.3860', longitud: '-5.9850', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.429' }, { id: 2, nombre: 'Gasolina 98', precio: '1.559' }, { id: 3, nombre: 'Diésel', precio: '1.359' }] },
  { idEstacion: '5', nombre: 'CEPSA - TRIANA', direccion: 'Calle Betis, 200', municipio: 'Sevilla', provincia: 'Sevilla', latitud: '37.3755', longitud: '-5.9980', horario: '06:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.439' }, { id: 2, nombre: 'Gasolina 98', precio: '1.569' }, { id: 3, nombre: 'Diésel', precio: '1.369' }] },
  { idEstacion: '6', nombre: 'CAMPSA - LOS REMEDIOS', direccion: 'Avenida de Kansas City, 30', municipio: 'Sevilla', provincia: 'Sevilla', latitud: '37.3650', longitud: '-5.9750', horario: '07:00-22:00', amenities: 'CAMPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.379' }] },
  
  // BARCELONA
  { idEstacion: '7', nombre: 'REPSOL - BARCELONA CENTRO', direccion: 'Passeig de Gràcia, 100', municipio: 'Barcelona', provincia: 'Barcelona', latitud: '41.3874', longitud: '2.1686', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.489' }, { id: 2, nombre: 'Gasolina 98', precio: '1.619' }, { id: 3, nombre: 'Diésel', precio: '1.389' }] },
  { idEstacion: '8', nombre: 'CEPSA - SANTS', direccion: 'Carrer de Sants, 150', municipio: 'Barcelona', provincia: 'Barcelona', latitud: '41.3754', longitud: '2.1350', horario: '06:00-23:30', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.479' }, { id: 2, nombre: 'Gasolina 98', precio: '1.609' }, { id: 3, nombre: 'Diésel', precio: '1.379' }] },
  
  // VALENCIA
  { idEstacion: '9', nombre: 'REPSOL - VALENCIA', direccion: 'Avenida del Puerto, 45', municipio: 'Valencia', provincia: 'Valencia', latitud: '39.4699', longitud: '-0.3763', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.369' }] },
  { idEstacion: '10', nombre: 'CEPSA - CIUDAD DE VALENCIA', direccion: 'Calle Xàbia, 80', municipio: 'Valencia', provincia: 'Valencia', latitud: '39.4850', longitud: '-0.3650', horario: '07:00-22:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.469' }, { id: 2, nombre: 'Gasolina 98', precio: '1.599' }, { id: 3, nombre: 'Diésel', precio: '1.379' }] },
  
  // MÁLAGA
  { idEstacion: '11', nombre: 'REPSOL - MÁLAGA', direccion: 'Avenida de Andalucía, 75', municipio: 'Málaga', provincia: 'Málaga', latitud: '36.7213', longitud: '-4.4214', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.349' }] },
  { idEstacion: '12', nombre: 'CEPSA - CENTRO MÁLAGA', direccion: 'Calle Larios, 50', municipio: 'Málaga', provincia: 'Málaga', latitud: '36.7201', longitud: '-4.4196', horario: '06:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.359' }] },
  
  // BILBAO
  { idEstacion: '13', nombre: 'REPSOL - BILBAO', direccion: 'Gran Vía, 55', municipio: 'Bilbao', provincia: 'Vizcaya', latitud: '43.2630', longitud: '-2.9350', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.499' }, { id: 2, nombre: 'Gasolina 98', precio: '1.629' }, { id: 3, nombre: 'Diésel', precio: '1.399' }] },
  { idEstacion: '14', nombre: 'CEPSA - BILBAO CENTRO', direccion: 'Calle Licenciado Poza, 30', municipio: 'Bilbao', provincia: 'Vizcaya', latitud: '43.2695', longitud: '-2.9250', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.489' }, { id: 2, nombre: 'Gasolina 98', precio: '1.619' }, { id: 3, nombre: 'Diésel', precio: '1.389' }] },
  
  // SALAMANCA
  { idEstacion: '15', nombre: 'REPSOL - SALAMANCA', direccion: 'Avenida de Portugal, 120', municipio: 'Salamanca', provincia: 'Salamanca', latitud: '40.9701', longitud: '-5.6625', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.419' }, { id: 2, nombre: 'Gasolina 98', precio: '1.549' }, { id: 3, nombre: 'Diésel', precio: '1.339' }] },
  { idEstacion: '16', nombre: 'CEPSA - SALAMANCA CENTRO', direccion: 'Paseo de Canalejas, 65', municipio: 'Salamanca', provincia: 'Salamanca', latitud: '40.9715', longitud: '-5.6650', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.429' }, { id: 2, nombre: 'Gasolina 98', precio: '1.559' }, { id: 3, nombre: 'Diésel', precio: '1.349' }] },
  
  // ZARAGOZA
  { idEstacion: '18', nombre: 'REPSOL - ZARAGOZA', direccion: 'Avenida de Ranillas, 45', municipio: 'Zaragoza', provincia: 'Zaragoza', latitud: '41.6563', longitud: '-1.0174', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.469' }, { id: 2, nombre: 'Gasolina 98', precio: '1.599' }, { id: 3, nombre: 'Diésel', precio: '1.369' }] },
  { idEstacion: '19', nombre: 'CEPSA - ZARAGOZA', direccion: 'Paseo de la Constitución, 80', municipio: 'Zaragoza', provincia: 'Zaragoza', latitud: '41.6500', longitud: '-1.0250', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.359' }] },
  
  // ALICANTE
  { idEstacion: '20', nombre: 'REPSOL - ALICANTE', direccion: 'Avenida de Maisonnave, 30', municipio: 'Alicante', provincia: 'Alicante', latitud: '38.3452', longitud: '-0.4810', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.359' }] },
  { idEstacion: '21', nombre: 'CEPSA - ALICANTE', direccion: 'Calle San Carlos, 55', municipio: 'Alicante', provincia: 'Alicante', latitud: '38.3500', longitud: '-0.4850', horario: '06:00-23:30', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.369' }] },
  
  // CÓRDOBA
  { idEstacion: '22', nombre: 'REPSOL - CÓRDOBA', direccion: 'Avenida del Brillante, 60', municipio: 'Córdoba', provincia: 'Córdoba', latitud: '37.8882', longitud: '-4.7663', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.439' }, { id: 2, nombre: 'Gasolina 98', precio: '1.569' }, { id: 3, nombre: 'Diésel', precio: '1.349' }] },
  { idEstacion: '23', nombre: 'CEPSA - CÓRDOBA', direccion: 'Calle Francisco de Paula Díaz, 35', municipio: 'Córdoba', provincia: 'Córdoba', latitud: '37.8920', longitud: '-4.7700', horario: '07:00-22:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.359' }] },
  
  // MURCIA
  { idEstacion: '24', nombre: 'REPSOL - MURCIA', direccion: 'Avenida de la Constitución, 25', municipio: 'Murcia', provincia: 'Murcia', latitud: '37.9922', longitud: '-1.1307', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.459' }, { id: 2, nombre: 'Gasolina 98', precio: '1.589' }, { id: 3, nombre: 'Diésel', precio: '1.369' }] },
  { idEstacion: '25', nombre: 'CEPSA - MURCIA', direccion: 'Calle Ronda de Levante, 70', municipio: 'Murcia', provincia: 'Murcia', latitud: '37.9950', longitud: '-1.1350', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.469' }, { id: 2, nombre: 'Gasolina 98', precio: '1.599' }, { id: 3, nombre: 'Diésel', precio: '1.379' }] },
  
  // TOLEDO
  { idEstacion: '26', nombre: 'REPSOL - TOLEDO', direccion: 'Avenida de Europa, 10', municipio: 'Toledo', provincia: 'Toledo', latitud: '39.8628', longitud: '-4.0273', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.449' }, { id: 2, nombre: 'Gasolina 98', precio: '1.579' }, { id: 3, nombre: 'Diésel', precio: '1.349' }] },
  
  // A CORUÑA
  { idEstacion: '31b', nombre: 'REPSOL - A CORUÑA', direccion: 'Avenida de Arteixo, 200', municipio: 'A Coruña', provincia: 'A Coruña', latitud: '43.3613', longitud: '-8.4123', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.499' }, { id: 2, nombre: 'Gasolina 98', precio: '1.629' }, { id: 3, nombre: 'Diésel', precio: '1.399' }] },
  { idEstacion: '31c', nombre: 'CEPSA - A CORUÑA CENTRO', direccion: 'Calle Orzán, 90', municipio: 'A Coruña', provincia: 'A Coruña', latitud: '43.3650', longitud: '-8.4100', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.489' }, { id: 2, nombre: 'Gasolina 98', precio: '1.619' }, { id: 3, nombre: 'Diésel', precio: '1.389' }] },
  
  // BADAJOZ
  { idEstacion: '28', nombre: 'REPSOL - BADAJOZ', direccion: 'Avenida de Elvas, 80', municipio: 'Badajoz', provincia: 'Badajoz', latitud: '38.8794', longitud: '-6.9708', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.429' }, { id: 2, nombre: 'Gasolina 98', precio: '1.559' }, { id: 3, nombre: 'Diésel', precio: '1.329' }] },
  
  // PALMA DE MALLORCA
  { idEstacion: '40', nombre: 'REPSOL - PALMA DE MALLORCA', direccion: 'Avenida Argentina, 55', municipio: 'Palma de Mallorca', provincia: 'Islas Baleares', latitud: '39.5696', longitud: '2.6502', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.499' }, { id: 2, nombre: 'Gasolina 98', precio: '1.629' }, { id: 3, nombre: 'Diésel', precio: '1.399' }] },
  { idEstacion: '41', nombre: 'CEPSA - PALMA DE MALLORCA', direccion: 'Calle Fábrica, 25', municipio: 'Palma de Mallorca', provincia: 'Islas Baleares', latitud: '39.5720', longitud: '2.6550', horario: '07:00-23:00', amenities: 'CEPSA', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.489' }, { id: 2, nombre: 'Gasolina 98', precio: '1.619' }, { id: 3, nombre: 'Diésel', precio: '1.389' }] },
  
  // LAS PALMAS - CANARIAS
  { idEstacion: '43', nombre: 'REPSOL - LAS PALMAS', direccion: 'Avenida de Marítima del Norte, 100', municipio: 'Las Palmas de Gran Canaria', provincia: 'Las Palmas', latitud: '28.1235', longitud: '-15.4363', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.519' }, { id: 2, nombre: 'Gasolina 98', precio: '1.649' }, { id: 3, nombre: 'Diésel', precio: '1.419' }] },
  
  // SANTA CRUZ DE TENERIFE
  { idEstacion: '45', nombre: 'REPSOL - SANTA CRUZ DE TENERIFE', direccion: 'Avenida de Anaga, 45', municipio: 'Santa Cruz de Tenerife', provincia: 'Santa Cruz de Tenerife', latitud: '28.4694', longitud: '-16.2539', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.519' }, { id: 2, nombre: 'Gasolina 98', precio: '1.649' }, { id: 3, nombre: 'Diésel', precio: '1.419' }] },
  
  // CEUTA
  { idEstacion: '47', nombre: 'REPSOL - CEUTA', direccion: 'Avenida de Rey Juan Carlos I, 50', municipio: 'Ceuta', provincia: 'Ceuta', latitud: '35.8883', longitud: '-5.3058', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.539' }, { id: 2, nombre: 'Gasolina 98', precio: '1.669' }, { id: 3, nombre: 'Diésel', precio: '1.439' }] },
  
  // MELILLA
  { idEstacion: '49', nombre: 'REPSOL - MELILLA', direccion: 'Avenida de la Democracia, 40', municipio: 'Melilla', provincia: 'Melilla', latitud: '35.2922', longitud: '-2.9456', horario: '24 horas', amenities: 'REPSOL', products: [{ id: 1, nombre: 'Gasolina 95', precio: '1.529' }, { id: 2, nombre: 'Gasolina 98', precio: '1.659' }, { id: 3, nombre: 'Diésel', precio: '1.429' }] },
]
