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
