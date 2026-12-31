// ============================================================================
// Validación estacional de humedal en Escalona (Toledo) mediante MNDWI
// Sensor: Sentinel-2 (Copernicus SR_HARMONIZED, Nivel 2A)
// ============================================================================

// 1. Área de estudio (laguna junto a la carretera CM-543) y buffer de 3 km
var punto = ee.Geometry.Point([-4.410761, 40.180038]);
var area = punto.buffer(3000);

Map.centerObject(punto, 15);
Map.setOptions('SATELLITE');

// 2. Función para obtener la mediana estacional y calcular el MNDWI
function obtenerEstacion(fechaInicio, fechaFin) {
  var coleccion = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
    .filterBounds(area)
    .filterDate(fechaInicio, fechaFin)
    .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20));

  var mediana = coleccion.median().clip(area);
  // MNDWI = (Verde B3 - SWIR1 B11) / (Verde B3 + SWIR1 B11)
  var mndwi = mediana.normalizedDifference(['B3', 'B11']).rename('MNDWI');

  return { rgb: mediana, mndwi: mndwi };
}

// 3. Procesar Invierno y Verano
var invierno = obtenerEstacion('2025-12-01', '2026-03-01');
var verano   = obtenerEstacion('2026-06-01', '2026-09-01');

// 4. Parámetros de visualización (misma escala para comparar justamente)
var visRGB = {
  bands: ['B4', 'B3', 'B2'],
  min: 0,
  max: 3000
};

var visAgua = {
  min: -0.5,
  max: 0.5,
  palette: ['#d73027', '#ffffbf', '#4575b4'] // Rojo: seco | Amarillo: transición | Azul: agua libre
};

// 5. Añadir las 4 capas al mapa (activas las de invierno por defecto)
Map.addLayer(invierno.rgb,   visRGB,  '1. S2 Color Real - Invierno', true);
Map.addLayer(invierno.mndwi, visAgua, '2. MNDWI - Invierno',         true);
Map.addLayer(verano.rgb,     visRGB,  '3. S2 Color Real - Verano',   false);
Map.addLayer(verano.mndwi,   visAgua, '4. MNDWI - Verano',           false);

// Marcador del núcleo de la laguna
Map.addLayer(punto, {color: 'white'}, 'Núcleo laguna');
