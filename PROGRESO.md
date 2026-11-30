# PROGRESO — OpenMontage (fork vvtauler)

## Objetivo actual
Sincronizar el fork con upstream (`calesthio/OpenMontage`) y actualizar componentes.

## Hecho (2026-11-30)
- Rama `sync-upstream`: commit con los cambios locales que había + merge de `origin/main` (315 commits). Conflictos resueltos combinando ambos lados:
  - `CaptionOverlay.tsx`: se mantiene `position`/`verticalOffsetPx` (local) + `wordSeparator`/`direction`/`bottomOffset`/estilos (upstream). Con `position="top"` se usa paddingTop 460; con "bottom", `bottomOffset`.
  - `TalkingHead.tsx`: props locales (`durationSeconds`, `captionPosition`, `calculateTalkingHeadMetadata`) + props de caption de upstream; vídeo vía `resolveAsset` (upstream).
  - `fal_elevenlabs_tts.py`: lógica v4 de upstream + modelo/alias `eleven-v4-turbo` local.
  - Schema `pipeline_manifest`: versión upstream.
- `remotion-composer`: añadidos `three`, `@remotion/three`, `@react-three/fiber@8`, `@types/three`. Todo Remotion subido a 4.0.548.
- `sync-upstream` fusionada en `main` y subida al fork (`fork/main` = 91d8890).
- `tsc` sin errores. Render de prueba OK: Video002, HeroTitle.

## Hecho también
- HyperFrames: los 5 planos del proyecto 004 (worktree Artilugio) en 0.10.2; check OK y render idéntico a 0.8.27. Textos <28 px corregidos en 3j, 3g3h, 5g y 6f. Son vídeos de prueba: el usuario corregirá lo demás sobre ellos.
- `.venv` actualizado (2026-11-30): ~67 paquetes, incluidos google-genai 3 y huggingface_hub 2; `tenacity<9.2` por requisito de google-genai. Tests: 2916 OK / 5 fallos (todos showcase_card: el ffmpeg 7.0.2 estático de ~/.local/bin no trae `drawtext`).
- Arreglados (SIN commitear): `silence_cutter` speed_up en una pasada (filter_complex + fps de origen); `test_bmts_lite` usa sys.executable; `test_kling_o3` admite reference_to_video/o1 en el adaptador legacy del fork.

## Falta
- Commitear y subir esos 3 arreglos (pendiente de OK del usuario).
- Instalar un ffmpeg con `drawtext` y volver a pasar tests.
- `SocialClip` no renderiza con sus defaultProps: faltan `public/social-clips/01-hook.captions.json` y `source/final-cut.mp4` (no es por el merge).

## Decisiones
- No subir React 19 / R3F 9 / TypeScript 7: Remotion 4 va sobre React 18.
- Versiones `@remotion/*` deben ir siempre iguales.
