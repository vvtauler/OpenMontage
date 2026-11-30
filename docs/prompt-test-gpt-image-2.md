Quiero una prueba comparativa de coste/calidad para generacion de imagenes, no una
implementacion en produccion todavia. Contexto: canal ARTILUGIO, guion piloto del
trabuquete. Ya tenemos una imagen de referencia validada del objeto protagonista
(el Warwolf) generada con FLUX Pro: ref-a-warwolf-v2.png, con su prompt original
en la ficha "001 - Prompts generacion visual - Hook (fal.ai Kling O1).md" en
projects/ (recupera el prompt exacto de ahi, no lo reescribas de memoria).

Necesito que hagas lo siguiente:

1. Comprueba si ya existe alguna tool en tools/graphics/ (o en cualquier otro sitio
   del proyecto) para generar imagenes con GPT Image 2 (openai/gpt-image-2 en
   fal.ai). Si no existe, no la construyas todavia como tool de produccion - haz
   una llamada directa/de prueba a la API de fal.ai para este test puntual.

2. Genera UNA imagen de prueba con GPT Image 2 via fal.ai, calidad medium,
   usando el mismo prompt (o el mas fiel posible) que genero ref-a-warwolf-v2.png
   con FLUX Pro. Mismo objeto (trabuquete de contrapeso, sin ruedas, una sola caja
   de contrapeso, perfil/tres cuartos), mismo encuadre 16:9 full-bleed.

3. Genera una SEGUNDA imagen usando el endpoint gpt-image-2/edit con
   ref-a-warwolf-v2.png como imagen de referencia (image_urls), pidiendo el mismo
   Warwolf pero en un encuadre o escena ligeramente distinta (por ejemplo, mas
   alejado, con el castillo de Stirling de fondo usando tambien ref-b-stirling-castle.png
   como segunda referencia). Esto es para probar si el soporte de hasta 16 imagenes
   de referencia realmente mantiene la consistencia del objeto entre planos, cosa
   que FLUX Pro no puede hacer en este proyecto (confirmado en el diagnostico previo).

4. Reportame:
   - Coste real facturado de cada una de las dos llamadas (no la tarifa de lista,
     el cargo real).
   - Comparacion visual honesta frente a ref-a-warwolf-v2.png: nitidez/detalle,
     fidelidad del mecanismo (se lee bien el brazo, el fulcro, la caja de
     contrapeso?), cualquier anacronismo o elemento moderno colado en el fondo,
     y si el estilo encaja con la estetica "Dark Cinematic Technical" del canal
     (ver manual de identidad visual si lo tienes accesible).
   - La imagen editada con referencias (paso 3) mantiene realmente la identidad
     visual del Warwolf, o cambia de forma notable respecto al original?
   - Si no existe tool para esto en el proyecto: estimacion de esfuerzo para
     construirla siguiendo el patron de flux_image.py, y si tendria sentido que
     conviva con FLUX Pro (uno para hero shots por consistencia, otro por defecto)
     en vez de sustituirlo.

No integres nada en el pipeline de produccion todavia, esto es solo la prueba
para decidir con datos reales si merece la pena.
