// 1. Centrar el mapa en Escalona (Toledo)
var escalona = ee.Geometry.Point([-4.403, 40.168]);
Map.centerObject(escalona, 14);

// 2. LANDSAT 8 - Térmico de Invierno (Dic 2025 - Feb 2026)
var landsatInv = ee.ImageCollection('LANDSAT/LC08/C02/T1_L2')
  .filterBounds(escalona)
  .filterDate('2025-12-01', '2026-03-01')
  .filter(ee.Filter.lt('CLOUD_COVER', 15));

function aCelsius(img) {
  var lst = img.select('ST_B10')
    .multiply(0.00341802)
    .add(149.0)
    .subtract(273.15)
    .rename('LST_C');
  return lst.copyProperties(img, ['system:time_start']);
}

var lstInvierno = landsatInv.map(aCelsius).median();

var visParamsLST = {
  min: 10,
  max: 26,
  palette: [
    '0000FF', '00FFFF', 'FFFF00', 'FFD700', 'FFA500',
    'FF4500', 'FF0000', '8B0000', '800080', 'FFFFFF'
  ]
};

// 3. SENTINEL-2 - Color real de Invierno (mismas fechas)
var s2Inv = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(escalona)
  .filterDate('2025-12-01', '2026-03-01')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 15))
  .median();

// 4. Añadir capas al mapa
Map.addLayer(s2Inv, {bands: ['B4', 'B3', 'B2'], min: 0, max: 3000}, '1. Sentinel-2 Color Real (Invierno)');
Map.addLayer(lstInvierno, visParamsLST, '2. Térmico Landsat 8 (Invierno)');
