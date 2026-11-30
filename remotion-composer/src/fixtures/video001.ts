import { ExplainerProps } from "../Explainer";

// Video 001 — "La máquina medieval que podía derribar una muralla" (publicado).
// Generado a partir de edit_decisions.json + asset_manifest.json del proyecto
// OpenMontage `maquina-medieval-muralla`, para montarlo en el Explainer de Remotion
// y comparar visualmente contra el final-cut ya publicado (render_runtime: ffmpeg).
//
// OJO 1: edit_decisions.json usa in_seconds/out_seconds como rango de recorte DENTRO
// de cada clip fuente (los kb-cut-*/mg-* ya vienen pre-renderizados por corte), con la
// posición en la línea de tiempo implícita por el orden de concatenación (modelo ffmpeg).
// El Explainer de Remotion interpreta in_seconds/out_seconds como posición ABSOLUTA en
// la línea de tiempo. Aquí se recalculan como posiciones acumuladas para que cada plano
// caiga donde le corresponde, en vez de que los 45 cortes se apilen todos en el frame 0.
//
// OJO 2: las fuentes originales viven fuera de este repo (proyecto OpenMontage en
// /home/vvt/OpenMontage/projects/maquina-medieval-muralla/assets/...). Un `file://`
// absoluto lo resuelve resolveAsset(), pero el navegador del Studio (servido por http)
// no puede reproducir <Audio>/<OffthreadVideo> desde file:// — de ahí el
// MediaPlaybackError al abrir esta composición. Se enlazan por hardlink en
// public/video001/ (mismo patrón que public/social-clips/) y aquí se referencian como
// rutas relativas, servidas por HTTP vía staticFile() dentro de resolveAsset().
export const video001Fixture: ExplainerProps = {
  "cuts": [
    {
      "id": "cut-1",
      "source": "video001/kenburns/cut-1.mp4",
      "in_seconds": 0.0,
      "out_seconds": 3.3,
      "source_in_seconds": 0
    },
    {
      "id": "cut-2",
      "source": "video001/kenburns/cut-2.mp4",
      "in_seconds": 3.3,
      "out_seconds": 9.3,
      "source_in_seconds": 0
    },
    {
      "id": "cut-3",
      "source": "video001/kenburns/cut-3.mp4",
      "in_seconds": 9.3,
      "out_seconds": 12.92,
      "source_in_seconds": 0
    },
    {
      "id": "cut-4",
      "source": "video001/kenburns/cut-4.mp4",
      "in_seconds": 12.92,
      "out_seconds": 18.36,
      "source_in_seconds": 0
    },
    {
      "id": "cut-5",
      "source": "video001/kenburns/cut-5.mp4",
      "in_seconds": 18.36,
      "out_seconds": 20.9,
      "source_in_seconds": 0
    },
    {
      "id": "cut-6a",
      "source": "video001/kenburns/cut-6a.mp4",
      "in_seconds": 20.9,
      "out_seconds": 26.135,
      "source_in_seconds": 0
    },
    {
      "id": "cut-6b",
      "source": "video001/kenburns/cut-6b.mp4",
      "in_seconds": 26.135,
      "out_seconds": 31.87,
      "source_in_seconds": 0
    },
    {
      "id": "cut-7",
      "source": "video001/kenburns/cut-7.mp4",
      "in_seconds": 31.87,
      "out_seconds": 46.67,
      "source_in_seconds": 0
    },
    {
      "id": "cut-8",
      "source": "video001/kenburns/cut-8.mp4",
      "in_seconds": 46.67,
      "out_seconds": 56.73,
      "source_in_seconds": 0
    },
    {
      "id": "cut-9",
      "source": "video001/kenburns/cut-9.mp4",
      "in_seconds": 56.73,
      "out_seconds": 71.07,
      "source_in_seconds": 0
    },
    {
      "id": "cut-10",
      "source": "video001/kenburns/cut-10.mp4",
      "in_seconds": 71.07,
      "out_seconds": 74.4,
      "source_in_seconds": 0
    },
    {
      "id": "cut-11",
      "source": "video001/video/plano-11.mp4",
      "in_seconds": 74.4,
      "out_seconds": 90.76,
      "source_in_seconds": 0
    },
    {
      "id": "cut-12",
      "source": "video001/video/plano-12.mp4",
      "in_seconds": 90.76,
      "out_seconds": 108.89,
      "source_in_seconds": 0
    },
    {
      "id": "cut-13",
      "source": "video001/video/plano-13.mp4",
      "in_seconds": 108.89,
      "out_seconds": 120.35,
      "source_in_seconds": 0
    },
    {
      "id": "cut-14",
      "source": "video001/video/plano-14.mp4",
      "in_seconds": 120.35,
      "out_seconds": 137.58,
      "source_in_seconds": 0
    },
    {
      "id": "cut-15",
      "source": "video001/video/plano-15.mp4",
      "in_seconds": 137.58,
      "out_seconds": 147.16,
      "source_in_seconds": 0
    },
    {
      "id": "cut-16",
      "source": "video001/video/plano-16.mp4",
      "in_seconds": 147.16,
      "out_seconds": 158.27,
      "source_in_seconds": 0
    },
    {
      "id": "cut-17",
      "source": "video001/video/plano-17.mp4",
      "in_seconds": 158.27,
      "out_seconds": 167.97,
      "source_in_seconds": 0
    },
    {
      "id": "cut-18",
      "source": "video001/video/plano-18.mp4",
      "in_seconds": 167.97,
      "out_seconds": 177.94,
      "source_in_seconds": 0
    },
    {
      "id": "cut-19",
      "source": "video001/video/plano-19.mp4",
      "in_seconds": 177.94,
      "out_seconds": 191.38,
      "source_in_seconds": 0
    },
    {
      "id": "cut-20",
      "source": "video001/kenburns/cut-20.mp4",
      "in_seconds": 191.38,
      "out_seconds": 200.62,
      "source_in_seconds": 0
    },
    {
      "id": "cut-21",
      "source": "video001/kenburns/cut-21.mp4",
      "in_seconds": 200.62,
      "out_seconds": 212.56,
      "source_in_seconds": 0
    },
    {
      "id": "cut-22",
      "source": "video001/kenburns/cut-22.mp4",
      "in_seconds": 212.56,
      "out_seconds": 223.26,
      "source_in_seconds": 0
    },
    {
      "id": "cut-23",
      "source": "video001/kenburns/cut-23.mp4",
      "in_seconds": 223.26,
      "out_seconds": 237.06,
      "source_in_seconds": 0
    },
    {
      "id": "cut-24",
      "source": "video001/kenburns/cut-24.mp4",
      "in_seconds": 237.06,
      "out_seconds": 248.68,
      "source_in_seconds": 0
    },
    {
      "id": "cut-25a",
      "source": "video001/kenburns/cut-25a.mp4",
      "in_seconds": 248.68,
      "out_seconds": 250.563,
      "source_in_seconds": 0
    },
    {
      "id": "cut-25b",
      "source": "video001/kenburns/cut-25b.mp4",
      "in_seconds": 250.563,
      "out_seconds": 252.447,
      "source_in_seconds": 0
    },
    {
      "id": "cut-25c",
      "source": "video001/kenburns/cut-25c.mp4",
      "in_seconds": 252.447,
      "out_seconds": 254.83,
      "source_in_seconds": 0
    },
    {
      "id": "cut-26",
      "source": "video001/kenburns/cut-26.mp4",
      "in_seconds": 254.83,
      "out_seconds": 268.95,
      "source_in_seconds": 0
    },
    {
      "id": "cut-27",
      "source": "video001/kenburns/cut-27.mp4",
      "in_seconds": 268.95,
      "out_seconds": 280.3,
      "source_in_seconds": 0
    },
    {
      "id": "cut-28",
      "source": "video001/kenburns/cut-28.mp4",
      "in_seconds": 280.3,
      "out_seconds": 292.87,
      "source_in_seconds": 0
    },
    {
      "id": "cut-29",
      "source": "video001/kenburns/cut-29.mp4",
      "in_seconds": 292.87,
      "out_seconds": 309.11,
      "source_in_seconds": 0
    },
    {
      "id": "cut-30",
      "source": "video001/kenburns/cut-30.mp4",
      "in_seconds": 309.11,
      "out_seconds": 328.06,
      "source_in_seconds": 0
    },
    {
      "id": "cut-31",
      "source": "video001/kenburns/cut-31.mp4",
      "in_seconds": 328.06,
      "out_seconds": 344.52,
      "source_in_seconds": 0
    },
    {
      "id": "cut-32",
      "source": "video001/kenburns/cut-32.mp4",
      "in_seconds": 344.52,
      "out_seconds": 360.58,
      "source_in_seconds": 0
    },
    {
      "id": "cut-33a",
      "source": "video001/kenburns/cut-33a.mp4",
      "in_seconds": 360.58,
      "out_seconds": 362.997,
      "source_in_seconds": 0
    },
    {
      "id": "cut-33b",
      "source": "video001/kenburns/cut-33b.mp4",
      "in_seconds": 362.997,
      "out_seconds": 365.413,
      "source_in_seconds": 0
    },
    {
      "id": "cut-33c",
      "source": "video001/kenburns/cut-33c.mp4",
      "in_seconds": 365.413,
      "out_seconds": 368.33,
      "source_in_seconds": 0
    },
    {
      "id": "cut-34",
      "source": "video001/kenburns/cut-34.mp4",
      "in_seconds": 368.33,
      "out_seconds": 381.31,
      "source_in_seconds": 0
    },
    {
      "id": "cut-35",
      "source": "video001/kenburns/cut-35.mp4",
      "in_seconds": 381.31,
      "out_seconds": 392.41,
      "source_in_seconds": 0
    },
    {
      "id": "cut-36",
      "source": "video001/kenburns/cut-36.mp4",
      "in_seconds": 392.41,
      "out_seconds": 402.14,
      "source_in_seconds": 0
    },
    {
      "id": "cut-37",
      "source": "video001/kenburns/cut-37.mp4",
      "in_seconds": 402.14,
      "out_seconds": 412.08,
      "source_in_seconds": 0
    },
    {
      "id": "cut-38",
      "source": "video001/kenburns/cut-38.mp4",
      "in_seconds": 412.08,
      "out_seconds": 424.45,
      "source_in_seconds": 0
    },
    {
      "id": "cut-39",
      "source": "video001/kenburns/cut-39.mp4",
      "in_seconds": 424.45,
      "out_seconds": 434.33,
      "source_in_seconds": 0
    },
    {
      "id": "cut-40",
      "source": "video001/kenburns/cut-40.mp4",
      "in_seconds": 434.33,
      "out_seconds": 442.6,
      "source_in_seconds": 0
    }
  ],
  "overlays": [],
  "captions": [],
  "audio": {
    "narration": {
      "src": "video001/audio/narration-master.wav",
      "volume": 1
    }
  }
};
