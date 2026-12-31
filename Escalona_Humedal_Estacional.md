# Detección de Humedal Estacional mediante Teledetección Térmica (Escalona, Toledo)

## Objetivo
Identificar y validar una laguna estacional en Escalona (Toledo) que aparece aparentemente seca en la ortofoto base, combinando temperatura superficial terrestre (LST), imágenes ópticas de invierno y conocimiento de campo.

## Datos y Metodología
* **Zona de estudio:** Laguna estacional junto a la carretera CM-543, Escalona (Toledo). Coordenadas del núcleo: `-4.410761, 40.180038`.
* **Periodo analizado:** Invierno (`2025-12-01` a `2026-03-01`), calculando la mediana para eliminar nubes y valores atípicos.
* **Sensores:** Landsat 8 Nivel 2 (banda térmica `ST_B10` convertida a °C) y Sentinel-2 (color real `B4, B3, B2`).
* **Validación:** Contraste entre la ortofoto base seca, la anomalía térmica fría y la confirmación en campo.

## Resultados: Gradiente térmico (LST_C)
* **Núcleo de la laguna (azul oscuro):** 14,76 °C
* **Borde / zona de transición (amarillo):** 17,14 °C (+2,38 °C)
* **Terreno seco cercano (rojo claro):** 18,60 °C (+3,84 °C)
* **Suelo seco exterior (rojo intenso):** 19,35 °C (+4,59 °C)

**Diferencia total detectada:** 4,59 °C más fría en el centro de la laguna respecto al terreno agrícola circundante.
## Comparativa visual

| Ortofoto base (seca) | Sentinel-2 Invierno (color real) | Landsat 8 Térmico (LST) |
| :---: | :---: | :---: |
| ![Ortofoto seca](Ortofoto_seca.png) | ![Sentinel-2 Invierno](Sentinel2_Invierno.png) | ![Landsat 8 Térmico](Landsat8_termico.png) |
## Perfil de temperatura superficial

![Gradiente térmico LST](Gradiente_termico.png)
## Validación de la estacionalidad mediante el índice MNDWI

Una vez detectada la anomalía térmica y confirmada en color real, se realizó un análisis óptico multitemporal para comprobar si el humedal mantiene agua durante todo el año o se seca en verano.

### Metodología
- **Sensor:** Sentinel-2 (Copernicus `SR_HARMONIZED`, Nivel 2A) en Google Earth Engine, con un radio de recorte (*buffer*) de 3 km alrededor de la laguna.
- **Índice utilizado (`MNDWI`):** Se aplicó el *Modified Normalized Difference Water Index* combinando la banda del **Verde (`B3`)** y la del **Infrarrojo de Onda Corta (`SWIR1` / `B11`)**: `(B3 - B11) / (B3 + B11)`. Se eligió frente al NDWI clásico porque reduce el ruido del asfalto de la carretera CM-543 y del suelo desnudo, resaltando únicamente el agua libre en superficie.
- **Mediana estacional (`.median()`):** Se calculó la mediana de todas las imágenes limpias (con menos del 20 % de nubes) de **invierno** (`2025-12-01` a `2026-03-01`) y de **verano** (`2026-06-01` a `2026-09-01`). En lugar de usar una foto suelta de un día concreto, la mediana elimina nubes y evita falsos positivos por lluvias puntuales, mostrando el comportamiento real de cada estación.
- **Escala y paleta de color (`MNDWI`):** Ambas estaciones se visualizaron con el mismo rango (`min: -0.5, max: 0.5`) y la siguiente leyenda para garantizar una comparación visual exacta:
  - 🟥 **Rojo (`#d73027`, valores < 0):** Suelo seco, terreno agrícola o vegetación sin agua libre.
  - 🟨 **Amarillo / blanco (`#ffffbf`, valores ≈ 0):** Zonas de transición, humedad baja, asfalto (CM-543) o tejados.
  - 🟦 **Azul (`#4575b4`, valores > 0):** Presencia confirmada de lámina de agua libre en superficie.

### Resultados
- **Invierno (2025-12-01 a 2026-03-01):** En color real se aprecia un óvalo verdoso oscuro junto a la carretera CM-543, y en el `MNDWI` destaca un núcleo en **azul intenso** (valores positivos), confirmando la presencia estable de agua libre en superficie durante la mayor parte del periodo.
- **Verano (2026-06-01 a 2026-09-01):** En color real solo permanece la cicatriz seca de la cubeta, con tonos marrones similares al terreno agrícola circundante, y en el `MNDWI` la señal azul desaparece por completo pasando a tonos **rojos** (valores negativos).

### Comparativa visual (Invierno vs. Verano)
| Invierno (2025-12-01 a 2026-03-01) | Verano (2026-06-01 a 2026-09-01) |
| :---: | :---: |
| ![Sentinel-2 Color Real Invierno](S2_Color_INvierno.png) | ![Sentinel-2 Color Real Verano](S2_Color_Verano.png) |
| ![MNDWI Invierno](NDWI_invierno.png) | ![MNDWI Verano](NDWI_verano.png) |

### Conclusión
El contraste entre la mediana de invierno y la de verano confirma que el humedal de Escalona es una **laguna estacional**: retiene agua libre de forma constante durante los meses fríos/húmedos y se seca por completo en verano.
