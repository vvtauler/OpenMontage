# Resultado — Prueba comparativa GPT Image 2 (fal.ai) vs FLUX Pro

> Prueba puntual, no integrada en pipeline de producción. Contexto: canal ARTILUGIO, guion piloto del trabuquete (proyecto `maquina-medieval-muralla`). Ver petición original en [`prompt-test-gpt-image-2.md`](prompt-test-gpt-image-2.md).

## 1. ¿Existe ya una tool para esto?

No, no para fal.ai. Existe `tools/graphics/openai_image.py` (`OpenAIImage`), pero:

- Llama a la API **directa de OpenAI** (`client.images.generate`), no a fal.ai.
- Requiere `OPENAI_API_KEY`, que está **vacía** en el `.env` del proyecto → la tool está `UNAVAILABLE` ahora mismo.
- No soporta el endpoint `edit` con `image_urls` (referencias múltiples) que se quería probar.

`FAL_KEY` sí está configurada. La prueba se hizo con llamadas directas (`requests`) a `fal.run/openai/gpt-image-2` y `fal.run/openai/gpt-image-2/edit`, sin tocar producción ni construir tool nueva.

## 2. Prompt usado

Prompt REF-A **exacto**, recuperado de `projects/001 - Prompts generacion visual - Hook (fal.ai Kling O1).md` (el mismo que generó las referencias del Warwolf con FLUX Pro), sin reescribir de memoria. Framing 16:9 forzado vía parámetro `image_size: "landscape_16_9"` (no en el texto del prompt), igual que en FLUX Pro se controla por `width`/`height` fuera del prompt.

## 3. Imágenes generadas

- `projects/maquina-medieval-muralla/assets/images/test-gpt-image-2/warwolf-gptimage2-t2i.png` — text-to-image, calidad medium.
- `projects/maquina-medieval-muralla/assets/images/test-gpt-image-2/warwolf-gptimage2-edit.png` — endpoint `edit`, referencias: `ref-a-warwolf-v2.png` + `ref-b-stirling-castle.png`.

## 4. Coste real facturado

Capturado vía header `x-fal-billable-units` (cargo real, no tarifa de lista):

| Llamada | Coste real | Notas |
|---|---|---|
| Edit (2 referencias) | **$0.036** | Confirmado por header de respuesta |
| Text-to-image | No capturado | Se añadió la captura de headers *después* de esta llamada (error del proceso de prueba). Tarifa de lista fal para `medium` es $0.053, pero el edit real salió por debajo de lista ($0.036 vs $0.053) → no se puede asumir que el t2i coincida con la lista. Pendiente: repetir la llamada (~$0.03–0.05 adicionales) solo para capturar el header si se necesita el dato exacto. |

## 5. Comparación visual honesta vs `ref-a-warwolf-v2.png` (FLUX Pro)

- **Nitidez/detalle:** el t2i de GPT Image 2 es más nítido — veta de madera, textura de cuerda y hierro más definidas que en el FLUX.
- **Fidelidad al prompt:** GPT Image 2 siguió mejor el propio prompt de FLUX — respetó el "neutral dark charcoal (#0E0E11) studio-style background" que pedía el texto; el FLUX original lo ignoró y puso un fondo de cielo nublado exterior. También se lee mejor la "leather sling coiled at the arm's end" explícita del prompt; en el FLUX hay más bien un gancho/anilla metálica.
- **Fidelidad del mecanismo:** en el t2i de GPT se lee muy bien el fulcro (estructura en A), el brazo, y una única caja de contrapeso — coherente con "sin ruedas, una sola caja". El FLUX usa un poste vertical único en vez de armazón en A; ambos son interpretaciones plausibles de trabuquete de contrapeso, ninguno es históricamente "incorrecto".
- **Anacronismos:** ninguno en ninguna de las dos imágenes de GPT Image 2.
- **Encaje con "Dark Cinematic Technical"** (manual de identidad ARTILUGIO v2.2, sección 6/13: negro carbón `#0E0E11`, claroscuro con luz de fragua/museo): el t2i de GPT Image 2 encaja **mejor** con el manual que el propio `ref-a-warwolf-v2.png` actual (que tiene fondo de cielo diurno, no el "negro carbón en penumbra" que pide el manual). Ninguna de las dos versiones incorpora el toque de "boceto de ingeniería antigua" que también menciona el manual — ambas son puro render fotorrealista.

## 6. ¿La imagen editada mantiene la identidad del Warwolf?

Parcialmente, no del todo. Mantiene lo conceptual — sin ruedas, una sola caja de contrapeso, brazo largo con gancho, mismo periodo histórico — pero **cambia la geometría del armazón**: pasa del poste vertical único del `ref-a-warwolf-v2.png` original a una estructura en A (más parecida a la que generó el propio t2i de GPT en el paso anterior que a la referencia real dada). Es decir, el soporte de hasta 16 imágenes de referencia sí ayuda a mantener la *identidad conceptual* del objeto entre planos (cosa que FLUX Pro no puede hacer), pero no garantiza fidelidad estructural pixel a pixel — para eso haría falta un prompt de edición más restrictivo forzando "misma silueta exacta del frame de referencia".

## 7. Estimación de esfuerzo si se quisiera construir la tool

Bajo — 1-2 horas. Prácticamente un clon de `flux_image.py` con dos cambios:

1. Endpoint `openai/gpt-image-2` / `.../edit` en vez de `fal-ai/flux-pro/v1.1`.
2. Un `input_schema` con `image_urls` opcional (activa el modo edit) más un helper de subida a fal storage (`storage/upload/initiate` + `PUT`) para convertir rutas locales en URLs públicas antes de la llamada — ese paso no existe todavía en ningún tool de `tools/graphics/`.

**Recomendación:** que conviva con FLUX Pro en vez de sustituirlo. FLUX Pro sigue siendo más barato para plano suelto sin necesidad de consistencia (~$0.05, sin coste de fal storage upload). GPT Image 2 vía `edit` sería la opción para **hero shots que necesitan mantener el mismo objeto entre varios planos** — hueco que hoy no cubre nada en el proyecto.

---

*No se ha integrado nada en el pipeline de producción. Esta prueba es solo para decidir con datos reales si merece la pena construir la tool.*
