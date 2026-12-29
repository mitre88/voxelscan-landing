export type Lang = "es" | "en" | "fr";

export type ExportFormatId = "stl" | "usdz" | "obj" | "ply" | "cad";

export interface ShowcaseTabCopy {
  id: "iphone" | "duo" | "gallery" | "video" | "model" | "mesh" | "share";
  label: string;
  captionTitle: string;
  captionBody: string;
  deviceTag: string;
}

export interface GuideStepCopy {
  step: string;
  title: string;
  summary: string;
  bullets: string[];
  recommendedSettingLabel: string;
  recommendedSettingValue: string;
}

export interface ExportFormatCopy {
  id: ExportFormatId;
  name: string;
  ext: string;
  tagline: string;
  units: string;
  bestFor: string;
  qualityNote: string;
  details: string[];
  software: string[];
  previewLabel: string;
  previewCode: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    features: string;
    guide: string;
    export: string;
    compatibility: string;
    support: string;
    download: string;
    openMenu: string;
    closeMenu: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    languageLabel: string;
  };
  hero: {
    chip: string;
    qrAriaLabel: string;
    showcaseLabel: string;
    playVideo: string;
    pauseVideo: string;
    videoLabel: string;
    tabs: ShowcaseTabCopy[];
  };
  benefits: {
    title: string;
    subtitle: string;
    privacy: string;
    languages: string;
  };
  guide: {
    title: string;
    subtitle: string;
    steps: GuideStepCopy[];
    settingsTitle: string;
    settingsSubtitle: string;
    settingsColumns: {
      setting: string;
      options: string;
      effect: string;
    };
    settingsRows: {
      name: string;
      values: string;
      effect: string;
    }[];
  };
  exports: {
    title: string;
    subtitle: string;
    unitsLabel: string;
    bestForLabel: string;
    qualityLabel: string;
    softwareLabel: string;
    formats: ExportFormatCopy[];
  };
  compatibility: {
    title: string;
    subtitle: string;
    reqTitle: string;
    reqBody: string;
    groups: {
      category: string;
      items: string[];
    }[];
    nonLidarNote: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  download: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaCopy: string;
    copied: string;
    qrHeading: string;
    qrCaption: string;
    qrAriaLabel: string;
    directLinkLabel: string;
    specs: string[];
  };
  footer: {
    tagline: string;
    productHeading: string;
    resourcesHeading: string;
    legalHeading: string;
    supportLink: string;
    privacyLink: string;
    appStoreLink: string;
    externalSupport: string;
    rights: string;
    madeBy: string;
  };
  support: {
    backHome: string;
    title: string;
    subtitle: string;
    contactTitle: string;
    contactBody: string;
    contactInclude: string[];
    emailButton: string;
    troubleshootingTitle: string;
    troubleshooting: {
      title: string;
      body: string;
    }[];
    quickLinksTitle: string;
    openExternal: string;
    privacyLink: string;
    appStoreLink: string;
  };
  privacy: {
    backHome: string;
    title: string;
    updated: string;
    summary: string;
    sections: {
      title: string;
      body: string[];
    }[];
    contactLabel: string;
    externalLink: string;
    supportLink: string;
  };
}

export const translations: Record<Lang, Translations> = {
  es: {
    meta: {
      title: "AI Scan 3D — Escáner LiDAR 3D para iPhone y iPad",
      description:
        "Escanea objetos y habitaciones con LiDAR en iPhone y iPad. Aprende a capturar, comprobar medidas y elegir el formato de exportación con AI Scan 3D.",
    },
    skipToContent: "Saltar al contenido principal",
    nav: {
      features: "Funciones",
      guide: "Cómo usar",
      export: "Exportación",
      compatibility: "Compatibilidad",
      support: "Soporte",
      download: "Descargar",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      toggleThemeLight: "Cambiar a tema claro",
      toggleThemeDark: "Cambiar a tema oscuro",
      languageLabel: "Idioma",
    },
    hero: {
      chip: "LiDAR para iPhone y iPad Pro · iOS 17+",
      qrAriaLabel: "Código QR para descargar AI Scan 3D en el App Store (id6762030292)",
      showcaseLabel: "Vistas reales de AI Scan 3D",
      playVideo: "Reproducir demo",
      pauseVideo: "Pausar demo",
      videoLabel: "Video de vista previa de AI Scan 3D en iPhone",
      tabs: [
        {
          id: "model",
          label: "Vista 3D",
          deviceTag: "Visor de objetos",
          captionTitle: "¿Qué quedó dentro del escaneo?",
          captionBody: "Si la app consigue separar la pieza, alterna entre Objeto y Escaneo completo. Así puedes detectar si la mesa afecta las medidas aproximadas del asistente CAD.",
        },
        {
          id: "mesh",
          label: "Malla",
          deviceTag: "Vista alámbrica",
          captionTitle: "Busca huecos antes de exportar",
          captionBody: "Acerca la vista a un borde fino. Si la trama se interrumpe donde debería haber una superficie, vuelve a capturar desde otro ángulo. Cambia a Puntos para ver la distribución de vértices.",
        },
        {
          id: "share",
          label: "Exportar",
          deviceTag: "Opciones para compartir",
          captionTitle: "Elige qué va a recibir la otra persona",
          captionBody: "Para compartir solo el objeto detectado, elige OBJ, STL o PLY. Para USDZ o el perfil CAD JSON selecciona Escaneo completo. Revisa la copia antes de enviarla.",
        },
        {
          id: "iphone",
          label: "iPhone Pro",
          deviceTag: "iPhone 6.9″ · Modo objeto",
          captionTitle: "Encuadre claro antes de capturar",
          captionBody: "Elige Modo objeto o Modo habitación, consulta consejos de distancia y empieza a escanear en un toque.",
        },
        {
          id: "duo",
          label: "iPhone Duo",
          deviceTag: "Pantalla interior desplegada",
          captionTitle: "Diseño a dos columnas",
          captionBody: "En pantallas desplegadas los modos, consejos y el botón principal conviven lado a lado sin recortes.",
        },
        {
          id: "gallery",
          label: "Galería 3D",
          deviceTag: "Archivo local en el dispositivo",
          captionTitle: "Biblioteca 100% local",
          captionBody: "Busca, inspecciona conteo de triángulos y tamaño en MB, renombra o exporta cualquier escaneo sin internet.",
        },
        {
          id: "video",
          label: "Video demo",
          deviceTag: "Vista previa · 15 s",
          captionTitle: "Reconoce los controles principales",
          captionBody: "Mira dónde están los modos de escaneo y los ajustes para configurar tu próxima captura.",
        },
      ],
    },
    benefits: {
      title: "Revisa la pieza desde todos los ángulos",
      subtitle: "Gira el modelo en la galería, descubre zonas sin cubrir y elige qué parte quieres compartir. Vista previa del visor en la versión 1.0.6.",
      privacy: "La captura y el procesamiento se hacen en tu dispositivo. Solo compartes los archivos que eliges.",
      languages: "Interfaz en español, inglés, francés, portugués de Brasil, japonés y chino simplificado.",
    },
    guide: {
      title: "Tu primer escaneo, paso a paso",
      subtitle:
        "Para empezar, prueba con un objeto mate que puedas rodear. Así aprenderás a reconocer qué zonas necesitan otra pasada.",
      steps: [
        {
          step: "01",
          title: "Elige el modo y ajusta la captura",
          summary:
            "Abre Escanear, elige Objeto y permite el acceso a la cámara. En 1.0.6, elige el escaneo rápido LiDAR para seguir estos pasos.",
          bullets: [
            "Activa la captura de textura para guardar el color de la superficie.",
            "Para practicar, usa una pieza mate mediana con bordes reconocibles.",
            "Si vas a capturar un espacio completo, cambia a Habitación antes de empezar.",
          ],
          recommendedSettingLabel: "Configuración inicial sugerida",
          recommendedSettingValue: "Resolución Medio · Decimación Media",
        },
        {
          step: "02",
          title: "Orbita despacio a 30–150 cm",
          summary:
            "Mantén una distancia estable y una velocidad constante para que el sensor LiDAR fusione bien las caras y los bordes.",
          bullets: [
            "Da una vuelta completa a media altura. Repite un poco más arriba para ver la parte superior.",
            "Con luz uniforme verás mejor las texturas. Evita apuntar directamente hacia una ventana.",
            "Al terminar, guarda la captura con un nombre fácil de encontrar en la galería.",
          ],
          recommendedSettingLabel: "Distancia recomendada",
          recommendedSettingValue: "30–150 cm del objeto o superficie",
        },
        {
          step: "03",
          title: "Inspecciona malla y referencia CAD",
          summary:
            "Abre el escaneo en la galería para verificar que no falten zonas clave ni haya agujeros antes de llevarlo a tu computadora.",
          bullets: [
            "Consulta el ancho, alto y fondo aproximados en el asistente CAD.",
            "Alterna Sólido, Alámbrico y Puntos para detectar ruido o bordes abiertos.",
            "Previsualiza la escala física real colocando el modelo con AR Quick Look.",
          ],
          recommendedSettingLabel: "Última comprobación",
          recommendedSettingValue: "Contrasta una medida con el objeto real",
        },
        {
          step: "04",
          title: "Exporta en el formato adecuado",
          summary:
            "Elige entre cinco formatos o genera un video giratorio y compártelo por AirDrop, Archivos, correo o apps compatibles.",
          bullets: [
            "Elige STL para impresión y comprueba la escala. Desde 1.0.6 se guarda en milímetros.",
            "USDZ para AR Quick Look y CAD JSON para documentar dimensiones.",
            "Ajusta la calidad de exportación (Baja 25%, Media 60%, Alta 100%) según el peso deseado.",
          ],
          recommendedSettingLabel: "Para impresión 3D",
          recommendedSettingValue: "STL · Calidad Alta (100%)",
        },
      ],
      settingsTitle: "Qué controla cada ajuste dentro de la app",
      settingsSubtitle:
        "ARKit fija la densidad base del sensor LiDAR; estos parámetros controlan limpieza de ruido, muestreo de color y conteo final de triángulos.",
      settingsColumns: {
        setting: "Ajuste",
        options: "Opciones",
        effect: "Qué controla realmente",
      },
      settingsRows: [
        {
          name: "Resolución",
          values: "Bajo · Medio · Alto · Ultra",
          effect:
            "Controla pasadas de suavizado Taubin (5 a 1) e intervalo de color (0.5 s a 0.1 s). Ultra conserva más detalle fino y exige más batería.",
        },
        {
          name: "Decimación de malla",
          values: "Ninguna · Baja · Media · Alta",
          effect:
            "Define el porcentaje de triángulos conservados (100%, 75%, 50%, 25%). Protege contornos abiertos y huecos para no deformar la silueta.",
        },
        {
          name: "Captura de textura",
          values: "Activada / Desactivada",
          effect:
            "Asocia color de cámara a la malla durante el recorrido. Útil para USDZ, OBJ, PLY y videos; opcional si solo imprimirás en STL.",
        },
        {
          name: "Calidad de exportación",
          values: "Baja · Media · Alta",
          effect:
            "Escala el archivo saliente al exportar (25%, 60% o 100% de la geometría guardada) sin alterar tu escaneo original en la biblioteca.",
        },
      ],
    },
    exports: {
      title: "¿Qué formato te conviene?",
      subtitle:
        "Selecciona un formato para ver unidades, software compatible, comportamiento de malla y un ejemplo real de salida.",
      unitsLabel: "Unidades",
      bestForLabel: "Ideal para",
      qualityLabel: "Calidad recomendada",
      softwareLabel: "Compatible con",
      formats: [
        {
          id: "stl",
          name: "STL",
          ext: ".stl",
          tagline: "Estándar binario para impresión 3D a tamaño real.",
          units: "Milímetros desde 1.0.6",
          bestFor: "Slicers, soportes, maquetas y piezas de referencia.",
          qualityNote: "Usa Calidad Alta (100%) para preservar aristas y huecos.",
          details: [
            "Desde la versión 1.0.6, el STL usa milímetros. En versiones anteriores se guardaba en metros.",
            "Comprueba si hay caras abiertas en tu laminador antes de imprimir.",
            "Una pieza de 10 cm debería medir 100 mm en el laminador.",
          ],
          software: ["Bambu Studio", "PrusaSlicer", "UltiMaker Cura", "OrcaSlicer", "Fusion 360"],
          previewLabel: "Conversión de escala al exportar STL",
          previewCode: `// Geometría interna (ARKit)
altura_m  = 0.104 m
ancho_m   = 0.096 m
fondo_m   = 0.084 m

// Archivo binary .stl exportado
altura_mm = 104.0 mm
ancho_mm  =  96.0 mm
fondo_mm  =  84.0 mm`,
        },
        {
          id: "usdz",
          name: "USDZ",
          ext: ".usdz",
          tagline: "Formato nativo de Apple listo para AR Quick Look.",
          units: "Metros (m)",
          bestFor: "Visualización AR instantánea en iPhone, iPad, Mac y web Safari.",
          qualityNote: "Calidad Media (60%) equilibra nitidez y peso para AirDrop o mensajes.",
          details: [
            "Abre directamente con doble toque en Archivos, Mensajes y Vista Rápida AR.",
            "Conserva escala métrica nativa y colores de textura capturados.",
            "Ideal para enseñar prototipos o mobiliario a tamaño real en el entorno del cliente.",
          ],
          software: ["AR Quick Look", "Reality Composer", "Blender", "Xcode", "VisionOS"],
          previewLabel: "Metadatos típicos del archivo USDZ",
          previewCode: `format      : USDZ (Universal Scene Description)
units       : meters (1.0 = 100 cm)
ar_ready    : true (Quick Look compatible)
color_data  : included when texture enabled
destination : AirDrop · Files · Mail · Messages`,
        },
        {
          id: "obj",
          name: "OBJ",
          ext: ".obj",
          tagline: "Malla universal compatible con casi cualquier editor 3D o CAD.",
          units: "Metros (m)",
          bestFor: "Edición de malla, retopología, esculpido y calco CAD.",
          qualityNote: "Usa Calidad Alta (100%) si vas a importar como referencia en CAD.",
          details: [
            "Formato de texto ampliamente soportado en Windows, macOS y Linux.",
            "Conserva posiciones de vértices, normales y colores de vértice exportados.",
            "Fácil de abrir junto a referencias de escala en Blender, Rhino o Shapr3D.",
          ],
          software: ["Blender", "Rhino", "Shapr3D", "SolidWorks", "MeshLab", "Cinema 4D"],
          previewLabel: "Encabezado Wavefront OBJ",
          previewCode: `# Exported by AI Scan 3D (units: meters)
v 0.0482 0.0000 -0.0419 0.72 0.68 0.64
v 0.0491 0.0124 -0.0405 0.71 0.67 0.63
vn 0.8920 0.0410 -0.4501
f 1//1 2//2 3//3`,
        },
        {
          id: "ply",
          name: "PLY",
          ext: ".ply",
          tagline: "Nube de puntos y malla con soporte de color por vértice.",
          units: "Metros (m)",
          bestFor: "Inspección geométrica, CloudCompare, fotogrametría e investigación.",
          qualityNote: "Calidad Alta (100%) para conservar densidad original de vértices.",
          details: [
            "Preserva coordenadas, normales y canales RGB por vértice.",
            "Muy ligero para análisis de superficies, alineación ICP y scripts en Python.",
            "Compatible con herramientas científicas y visores de nubes de puntos.",
          ],
          software: ["CloudCompare", "MeshLab", "Open3D", "Blender", "Unity"],
          previewLabel: "Cabecera PLY con atributos RGB",
          previewCode: `ply
format ascii 1.0
element vertex 18420
property float x
property float y
property float z
property uchar red
property uchar green
property uchar blue
end_header`,
        },
        {
          id: "cad",
          name: "CAD JSON",
          ext: ".json",
          tagline: "Perfil técnico estructurado generado en el dispositivo.",
          units: "Metros (m) + notas",
          bestFor: "Documentación técnica, automatización, control de calidad y handoff CAD.",
          qualityNote: "Se genera instantáneamente desde el archivo local .scangeom.",
          details: [
            "Esquema real de CADAnalysisService.swift con dimensiones aproximadas y puntaje.",
            "Incluye fuente de medición (objeto aislado vs caja completa), complejidad y grado.",
            "Añade notas explícitas recordando validar tolerancias críticas antes de fabricar.",
          ],
          software: ["Scripts Python", "Notion / Docs", "Pipelines CAD", "Fusion 360 notes"],
          previewLabel: "Esquema real de salida CAD JSON",
          previewCode: `{
  "scanName": "Taza de cerámica",
  "mode": "object",
  "score": 86,
  "grade": "excellent",
  "dimensions": {
    "widthMeters": 0.096,
    "heightMeters": 0.104,
    "depthMeters": 0.084
  },
  "vertexCount": 18420,
  "faceCount": 36250,
  "measurementSource": "ARKit LiDAR mesh sidecar, object isolated from its surroundings, oriented bounds in meters",
  "complexity": "Medium",
  "recommendation": "Good candidate for CAD tracing, 3D print reference, and manual primitive fitting."
}`,
        },
      ],
    },
    compatibility: {
      title: "Requisitos y dispositivos compatibles",
      subtitle: "AI Scan 3D aprovecha directamente el escáner LiDAR de hardware y ARKit en iOS y iPadOS.",
      reqTitle: "Requisitos mínimos del sistema",
      reqBody:
        "iOS 17.0 o iPadOS 17.0 o posterior. El escaneo 3D en vivo requiere un dispositivo Apple equipado con sensor LiDAR y soporte de reconstrucción de escena en ARKit.",
      groups: [
        {
          category: "iPhone Pro con LiDAR",
          items: [
            "iPhone 12 Pro / 12 Pro Max",
            "iPhone 13 Pro / 13 Pro Max",
            "iPhone 14 Pro / 14 Pro Max",
            "iPhone 15 Pro / 15 Pro Max",
            "iPhone 16 Pro / 16 Pro Max",
            "iPhone 17 Pro / 17 Pro Max",
          ],
        },
        {
          category: "iPhone Duo",
          items: [
            "Interfaz adaptada a pantalla exterior (plegado)",
            "Vista a dos columnas en pantalla interior (abierto)",
            "Galería ancha y transición continua al plegar/desplegar",
          ],
        },
        {
          category: "iPad Pro con LiDAR",
          items: [
            "iPad Pro 11″ (2.ª gen, 2020) y posteriores",
            "iPad Pro 12.9″ (4.ª gen, 2020) y posteriores",
            "iPad Pro 13″ con chip M4 y posteriores",
          ],
        },
      ],
      nonLidarNote:
        "Sin LiDAR puedes entrar a la galería local y a los ajustes. Para realizar una captura nueva necesitas un equipo con LiDAR y permiso de cámara.",
    },
    faq: {
      title: "Preguntas frecuentes",
      subtitle: "Respuestas directas sobre precio, precisión, privacidad y compatibilidad.",
      items: [
        {
          q: "¿Cuánto cuesta AI Scan 3D?",
          a: "AI Scan 3D se compra una sola vez en App Store. Abre la ficha para consultar el precio de tu país. No necesitas una suscripción ni una cuenta en la app.",
        },
        {
          q: "¿Qué tan precisas son las medidas del Asistente CAD?",
          a: "El sensor LiDAR del iPhone ofrece una referencia geométrica aproximada (útil para trazado CAD, volumen y previsualización). En Modo objeto, la app aísla la pieza de su mesa o piso para evitar medir todo el entorno. Aun así, no sustituye un calibrador ni ofrece tolerancias industriales STEP: verifica siempre las medidas críticas antes de fabricar.",
        },
        {
          q: "¿Por qué antes mi STL aparecía diminuto en PrusaSlicer o Bambu Studio?",
          a: "Los archivos STL no declaran unidades y la mayoría de los laminadores leen cada valor como milímetros. Desde la versión 1.0.6, AI Scan 3D exporta STL directamente en milímetros, de modo que un objeto de 10 cm se abre como 100 mm. OBJ, PLY y USDZ siguen en metros.",
        },
        {
          q: "¿Mis escaneos se suben a algún servidor?",
          a: "No. Todo el procesamiento, almacenamiento de la biblioteca, cálculo CAD, exportación y render de video ocurre en tu dispositivo. La app solo comparte un archivo cuando tú lo envías mediante la hoja de compartir de iOS.",
        },
        {
          q: "¿Cómo puedo escanear objetos brillantes, transparentes o muy oscuros?",
          a: "El LiDAR funciona con luz infrarroja, por lo que espejos, vidrio y plástico brillante pueden generar huecos. Prueba con luz difusa uniforme, aplica cinta de papel mate temporal si el objeto lo permite y muévete despacio alrededor.",
        },
        {
          q: "¿En qué idiomas está disponible la app?",
          a: "AI Scan 3D incluye interfaz completa en Inglés, Español, Francés, Portugués (Brasil), Japonés y Chino simplificado, con selector de idioma instantáneo dentro de Ajustes.",
        },
      ],
    },
    download: {
      title: "Descarga AI Scan 3D y empieza tu primer escaneo",
      subtitle:
        "Escanea el código QR desde tu iPhone o iPad con LiDAR o abre el enlace directo a App Store.",
      ctaPrimary: "Ver en App Store",
      ctaCopy: "Copiar enlace de App Store",
      copied: "Enlace copiado al portapapeles",
      qrHeading: "Abre la ficha con el QR",
      qrCaption: "Abre la cámara de tu iPhone o iPad y toca el enlace que aparece.",
      qrAriaLabel: "Código QR grande para descargar AI Scan 3D desde el App Store",
      directLinkLabel: "Enlace directo:",
      specs: ["LiDAR", "iOS 17+", "Compra única", "Sin cuenta", "Procesamiento local", "6 idiomas"],
    },
    footer: {
      tagline: "Escanea con LiDAR y revisa tus modelos en el iPhone o iPad.",
      productHeading: "Producto",
      resourcesHeading: "Recursos",
      legalHeading: "Legal y soporte",
      supportLink: "Centro de soporte",
      privacyLink: "Política de privacidad",
      appStoreLink: "Ver en App Store",
      externalSupport: "Página pública en GitHub Pages",
      rights: "Todos los derechos reservados.",
      madeBy: "Desarrollado por Alejandro Hernandez Mitre · NEXTECH.IA",
    },
    support: {
      backHome: "Volver a AI Scan 3D",
      title: "Soporte de AI Scan 3D",
      subtitle: "Ayuda con captura LiDAR, escaneos guardados, medidas aproximadas CAD y exportación.",
      contactTitle: "Contacto directo",
      contactBody:
        "Escríbenos a bedr10_capacitacion@hotmail.com. No hace falta adjuntar un escaneo para iniciar la consulta.",
      contactInclude: [
        "Modelo de iPhone o iPad.",
        "Versión de iOS o iPadOS y versión de AI Scan 3D (por ejemplo, 1.0.6).",
        "Qué intentabas hacer y cualquier mensaje de error visible.",
      ],
      emailButton: "Enviar correo a soporte",
      troubleshootingTitle: "Solución rápida de problemas comunes",
      troubleshooting: [
        {
          title: "La cámara no inicia al pulsar Empezar",
          body: "Verifica en Ajustes de iOS → AI Scan 3D que el permiso de Cámara esté activado y confirma que tu dispositivo tenga sensor LiDAR.",
        },
        {
          title: "El STL se ve demasiado grande o pequeño",
          body: "Comprueba una medida conocida al importar. A partir de 1.0.6 el STL se genera en milímetros. Si tu archivo anterior se abre mil veces más pequeño, indica que sus unidades de origen son metros.",
        },
        {
          title: "La malla muestra huecos o ruido en vidrio/metal",
          body: "Usa iluminación pareja, reduce reflejos con cinta mate temporal y acércate a 30–150 cm moviéndote lentamente alrededor del objeto.",
        },
        {
          title: "El escaneo se detuvo por tamaño",
          body: "La app detiene el crecimiento cuando el archivo se acerca al límite seguro de guardado para proteger tu escaneo. Guarda esa sesión y divide espacios muy grandes en secciones.",
        },
      ],
      quickLinksTitle: "Enlaces útiles",
      openExternal: "Abrir guía de soporte en GitHub Pages",
      privacyLink: "Leer política de privacidad",
      appStoreLink: "Abrir en App Store",
    },
    privacy: {
      backHome: "Volver a AI Scan 3D",
      title: "Política de privacidad",
      updated: "Última actualización: 28 de diciembre de 2026",
      summary:
        "Tus escaneos, fotografías, planos de habitación y medidas se procesan y guardan localmente en tu dispositivo. AI Scan 3D no envía escaneos al desarrollador ni a servicios externos de IA. Solo tú decides si compartes un archivo exportado.",
      sections: [
        {
          title: "1. Cámara, LiDAR, captura guiada y habitaciones",
          body: [
            "AI Scan 3D (incluida la versión 1.0.6) utiliza la cámara, la profundidad LiDAR, el seguimiento de ARKit, la reconstrucción fotográfica guiada en el dispositivo (Apple Object Capture) y el reconocimiento de habitaciones (Apple RoomPlan) para reconstruir objetos y espacios cercanos. Todo este procesamiento ocurre en el dispositivo.",
            "El permiso de cámara es necesario para realizar nuevos escaneos y puedes revocarlo cuando quieras desde Ajustes de iOS o iPadOS. La app no graba audio ni utiliza el micrófono.",
          ],
        },
        {
          title: "2. Almacenamiento local y APIs del sistema",
          body: [
            "Los archivos 3D, archivos auxiliares de geometría y color, imágenes temporales de reconstrucción, resúmenes de habitaciones y preferencias en UserDefaults (resolución, simplificación, textura, idioma, introducción y recordatorios) se guardan en el almacenamiento local de la app. Las fechas de archivo organizan tu biblioteca local y el tiempo de actividad del sistema se consulta únicamente como control local de espera al codificar videos giratorios.",
            "Eliminar un escaneo dentro de la app borra su registro y archivos asociados. Desinstalar la app elimina su almacenamiento local. Las copias que exportes a Archivos, Fotos u otras apps se gestionan por separado.",
          ],
        },
        {
          title: "3. Exportación y uso compartido",
          body: [
            "Al exportar (STL en milímetros, OBJ, PLY, USDZ, objeto aislado o escaneo completo, perfil CAD JSON y video MP4 giratorio), la app genera el archivo localmente. Cuando usas la hoja de compartir del sistema, tú eliges el destino. El desarrollador no recibe ninguna copia.",
          ],
        },
        {
          title: "4. Sin cuentas, analítica ni rastreo",
          body: [
            "AI Scan 3D no requiere registro, no ofrece sincronización en la nube propia, no incluye SDK de publicidad ni analítica y no te rastrea en otras apps o sitios web. Tampoco tiene compras dentro de la app ni suscripciones en la versión 1.0.6.",
          ],
        },
        {
          title: "5. Recordatorios opcionales",
          body: [
            "Si activas los recordatorios diarios (7:00 y 19:00), las notificaciones se programan localmente en tu dispositivo sin usar servidores push externos.",
          ],
        },
        {
          title: "6. Este sitio web y contacto",
          body: [
            "Este sitio informativo se aloja en Vercel y ofrece enlaces directos al App Store y páginas de soporte. No usa formularios invasivos ni cookies de rastreo publicitario. Al escribir a bedr10_capacitacion@hotmail.com, usamos tu correo y mensaje únicamente para atender tu solicitud de soporte o privacidad.",
          ],
        },
      ],
      contactLabel: "Contacto de privacidad:",
      externalLink: "Ver política en GitHub Pages",
      supportLink: "Ir a soporte",
    },
  },

  en: {
    meta: {
      title: "AI Scan 3D — On-Device LiDAR 3D Scanner for iPhone & iPad",
      description:
        "Scan objects and rooms with LiDAR on iPhone and iPad. Learn to capture a model, check dimensions and pick an export format in AI Scan 3D.",
    },
    skipToContent: "Skip to main content",
    nav: {
      features: "Features",
      guide: "How to use",
      export: "Export",
      compatibility: "Compatibility",
      support: "Support",
      download: "Download",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      toggleThemeLight: "Switch to light theme",
      toggleThemeDark: "Switch to dark theme",
      languageLabel: "Language",
    },
    hero: {
      chip: "LiDAR for iPhone and iPad Pro · iOS 17+",
      qrAriaLabel: "QR code to download AI Scan 3D on the App Store (id6762030292)",
      showcaseLabel: "Real AI Scan 3D views",
      playVideo: "Play demo",
      pauseVideo: "Pause demo",
      videoLabel: "AI Scan 3D preview video on iPhone",
      tabs: [
        {
          id: "model",
          label: "3D view",
          deviceTag: "Object viewer",
          captionTitle: "What did your scan include?",
          captionBody: "If the app separates the object, switch between Object and Full Scan. Check whether the table affects the approximate dimensions in the CAD assistant.",
        },
        {
          id: "mesh",
          label: "Mesh",
          deviceTag: "Wireframe view",
          captionTitle: "Find gaps before you export",
          captionBody: "Zoom in on a thin edge. A break where the surface should be continuous calls for another angle. Switch to Points to see the vertex distribution.",
        },
        {
          id: "share",
          label: "Export",
          deviceTag: "Sharing options",
          captionTitle: "Choose what others receive",
          captionBody: "Choose OBJ, STL or PLY to share just the detected object. Select Full Scan for USDZ or CAD JSON. Check the exported copy before you send it.",
        },
        {
          id: "iphone",
          label: "iPhone Pro",
          deviceTag: "iPhone 6.9″ · Object Mode",
          captionTitle: "Clear framing before you capture",
          captionBody: "Pick Object or Room mode, check distance tips, and start scanning in a single tap.",
        },
        {
          id: "duo",
          label: "iPhone Duo",
          deviceTag: "Unfolded inner display",
          captionTitle: "Two-column layout",
          captionBody: "When unfolded, scan modes, tips, and the primary action sit comfortably side by side with zero clipping.",
        },
        {
          id: "gallery",
          label: "3D Gallery",
          deviceTag: "Local on-device archive",
          captionTitle: "100% local library",
          captionBody: "Search scans, inspect triangle counts and MB footprint, rename, or export offline.",
        },
        {
          id: "video",
          label: "Demo video",
          deviceTag: "Preview · 15 s",
          captionTitle: "Get to know the controls",
          captionBody: "See where to find the scanning modes and settings for your next capture.",
        },
      ],
    },
    benefits: {
      title: "Inspect a piece from every angle",
      subtitle: "Rotate a model in Gallery, find missed areas and choose what to share. Preview of the viewer in version 1.0.6.",
      privacy: "Capture and processing happen on your device. You choose which files to share.",
      languages: "The app is available in six languages.",
    },
    guide: {
      title: "Your first scan, step by step",
      subtitle:
        "Start with a matte object you can walk around. Learn to spot the surfaces that need another pass.",
      steps: [
        {
          step: "01",
          title: "Choose mode & capture settings",
          summary:
            "Open Scan, choose Object and allow camera access. In 1.0.6, use Quick LiDAR Scan for these steps.",
          bullets: [
            "Object Mode: best for parts, enclosures, shoes, sculptures, and medium furniture.",
            "Room Mode: captures walls, corners, floors, and interior spatial references.",
            "Enable Auto-capture Texture when you need camera color for USDZ, OBJ, or PLY.",
          ],
          recommendedSettingLabel: "Suggested starting preset",
          recommendedSettingValue: "Resolution Medium · Decimation Medium",
        },
        {
          step: "02",
          title: "Orbit slowly at 30–150 cm",
          summary:
            "Keep a steady distance and smooth pace so LiDAR aligns edges and surfaces cleanly without drift.",
          bullets: [
            "Walk around the object once, then repeat the pass from a higher angle.",
            "Use even lighting and avoid pointing directly at a window.",
            "Finish the scan and give it a name you can find in Gallery.",
          ],
          recommendedSettingLabel: "Recommended range",
          recommendedSettingValue: "30–150 cm from the target surface",
        },
        {
          step: "03",
          title: "Audit the mesh & CAD reference",
          summary:
            "Open your scan from the local gallery to inspect coverage, holes, and approximate dimensions before moving to desktop.",
          bullets: [
            "Toggle Solid, Wireframe, and Points to catch noise or missing faces.",
            "Open CAD Assist for approximate width × height × depth and readiness score.",
            "Check physical scale in your room with AR Quick Look.",
          ],
          recommendedSettingLabel: "Final check",
          recommendedSettingValue: "Compare a dimension with the actual object",
        },
        {
          step: "04",
          title: "Export in the right format",
          summary:
            "Choose from five formats or a turntable video and share via AirDrop, Files, Mail, or any compatible app.",
          bullets: [
            "Choose STL for the slicer and check the scale. Version 1.0.6 starts writing millimetres.",
            "USDZ for AR Quick Look and CAD JSON for structured dimensions.",
            "Select export quality (Low 25%, Medium 60%, High 100%) without modifying your original scan.",
          ],
          recommendedSettingLabel: "For 3D printing",
          recommendedSettingValue: "STL · High quality (100%)",
        },
      ],
      settingsTitle: "What each in-app setting actually controls",
      settingsSubtitle:
        "ARKit fixes raw LiDAR density; these settings control noise cleanup, color sampling, and final triangle budget.",
      settingsColumns: {
        setting: "Setting",
        options: "Options",
        effect: "What it controls",
      },
      settingsRows: [
        {
          name: "Resolution",
          values: "Low · Medium · High · Ultra",
          effect:
            "Controls Taubin smoothing passes (5 down to 1) and color sample interval (0.5 s down to 0.1 s). Ultra retains finer detail and uses more power.",
        },
        {
          name: "Mesh Decimation",
          values: "None · Low · Medium · High",
          effect:
            "Sets retained triangle ratio (100%, 75%, 50%, 25%). Preserves open outlines and holes so silhouettes stay accurate.",
        },
        {
          name: "Auto-capture Texture",
          values: "On / Off",
          effect:
            "Samples camera color onto the mesh during scanning. Ideal for USDZ, OBJ, PLY, and video; optional for STL-only printing.",
        },
        {
          name: "Export Quality",
          values: "Low · Medium · High",
          effect:
            "Scales exported output (25%, 60%, or 100% of stored geometry) while keeping the original scan untouched.",
        },
      ],
    },
    exports: {
      title: "Which format fits your project?",
      subtitle:
        "Select a format to inspect units, compatible software, mesh behavior, and a real sample output.",
      unitsLabel: "Units",
      bestForLabel: "Best for",
      qualityLabel: "Recommended quality",
      softwareLabel: "Works with",
      formats: [
        {
          id: "stl",
          name: "STL",
          ext: ".stl",
          tagline: "Binary 3D printing standard exported at real scale.",
          units: "Millimetres from 1.0.6",
          bestFor: "Slicers, brackets, prototypes, and fit-check references.",
          qualityNote: "Use High quality (100%) to keep outlines and holes crisp.",
          details: [
            "STL uses millimetres from 1.0.6. Earlier versions used metres.",
            "Check the mesh for open faces before printing.",
            "A 10 cm part should read 100 mm in your slicer.",
          ],
          software: ["Bambu Studio", "PrusaSlicer", "UltiMaker Cura", "OrcaSlicer", "Fusion 360"],
          previewLabel: "Scale conversion on STL export",
          previewCode: `// Internal geometry (ARKit)
height_m  = 0.104 m
width_m   = 0.096 m
depth_m   = 0.084 m

// Exported binary .stl
height_mm = 104.0 mm
width_mm  =  96.0 mm
depth_mm  =  84.0 mm`,
        },
        {
          id: "usdz",
          name: "USDZ",
          ext: ".usdz",
          tagline: "Apple-native container ready for AR Quick Look.",
          units: "Metres (m)",
          bestFor: "Instant AR preview on iPhone, iPad, Mac, and Safari.",
          qualityNote: "Medium quality (60%) balances sharpness and sharing size.",
          details: [
            "Opens natively from Files, Messages, and AR Quick Look.",
            "Preserves metric scale and captured texture colors.",
            "Great for reviewing furniture or prototypes at real size on site.",
          ],
          software: ["AR Quick Look", "Reality Composer", "Blender", "Xcode", "VisionOS"],
          previewLabel: "Typical USDZ package properties",
          previewCode: `format      : USDZ (Universal Scene Description)
units       : meters (1.0 = 100 cm)
ar_ready    : true (Quick Look compatible)
color_data  : included when texture enabled
destination : AirDrop · Files · Mail · Messages`,
        },
        {
          id: "obj",
          name: "OBJ",
          ext: ".obj",
          tagline: "Universal mesh format supported across 3D & CAD tools.",
          units: "Metres (m)",
          bestFor: "Mesh editing, retopology, sculpting, and CAD tracing.",
          qualityNote: "Use High quality (100%) for CAD reference imports.",
          details: [
            "Widely supported across macOS, Windows, and Linux tools.",
            "Includes vertex coordinates, normals, and exported vertex colors.",
            "Easy to align in Blender, Rhino, or Shapr3D.",
          ],
          software: ["Blender", "Rhino", "Shapr3D", "SolidWorks", "MeshLab", "Cinema 4D"],
          previewLabel: "Wavefront OBJ sample",
          previewCode: `# Exported by AI Scan 3D (units: meters)
v 0.0482 0.0000 -0.0419 0.72 0.68 0.64
v 0.0491 0.0124 -0.0405 0.71 0.67 0.63
vn 0.8920 0.0410 -0.4501
f 1//1 2//2 3//3`,
        },
        {
          id: "ply",
          name: "PLY",
          ext: ".ply",
          tagline: "Point cloud & mesh format with per-vertex RGB color.",
          units: "Metres (m)",
          bestFor: "Inspection, CloudCompare, pipelines, and research.",
          qualityNote: "High quality (100%) preserves full vertex density.",
          details: [
            "Stores coordinates, normals, and RGB vertex attributes.",
            "Convenient for ICP alignment, Python analysis, and point clouds.",
            "Opens cleanly in scientific viewers and 3D engines.",
          ],
          software: ["CloudCompare", "MeshLab", "Open3D", "Blender", "Unity"],
          previewLabel: "PLY header with RGB attributes",
          previewCode: `ply
format ascii 1.0
element vertex 18420
property float x
property float y
property float z
property uchar red
property uchar green
property uchar blue
end_header`,
        },
        {
          id: "cad",
          name: "CAD JSON",
          ext: ".json",
          tagline: "Structured technical readiness profile generated locally.",
          units: "Metres (m) + notes",
          bestFor: "Documentation, handoff, automation, and QA checks.",
          qualityNote: "Generated instantaneously from the local .scangeom sidecar.",
          details: [
            "Matches the real CADAnalysisService.swift schema with score and bounds.",
            "Reports measurement source (isolated object vs full scan) and complexity.",
            "Includes explicit notes reminding users to verify critical tolerances.",
          ],
          software: ["Python scripts", "Docs / Notion", "CAD pipelines", "Fusion 360 notes"],
          previewLabel: "Real CAD JSON output schema",
          previewCode: `{
  "scanName": "Ceramic Mug",
  "mode": "object",
  "score": 86,
  "grade": "excellent",
  "dimensions": {
    "widthMeters": 0.096,
    "heightMeters": 0.104,
    "depthMeters": 0.084
  },
  "vertexCount": 18420,
  "faceCount": 36250,
  "measurementSource": "ARKit LiDAR mesh sidecar, object isolated from its surroundings, oriented bounds in meters",
  "complexity": "Medium",
  "recommendation": "Good candidate for CAD tracing, 3D print reference, and manual primitive fitting."
}`,
        },
      ],
    },
    compatibility: {
      title: "Requirements & compatible devices",
      subtitle: "AI Scan 3D runs directly on Apple's hardware LiDAR Scanner and ARKit.",
      reqTitle: "Minimum requirements",
      reqBody:
        "Requires iOS 17.0 or iPadOS 17.0 or later. Live 3D scanning requires a LiDAR-equipped Apple device with ARKit scene-reconstruction support.",
      groups: [
        {
          category: "LiDAR iPhone Pro",
          items: [
            "iPhone 12 Pro / 12 Pro Max",
            "iPhone 13 Pro / 13 Pro Max",
            "iPhone 14 Pro / 14 Pro Max",
            "iPhone 15 Pro / 15 Pro Max",
            "iPhone 16 Pro / 16 Pro Max",
            "iPhone 17 Pro / 17 Pro Max",
          ],
        },
        {
          category: "iPhone Duo",
          items: [
            "Adapted cover display layout (folded)",
            "Two-column inner display layout (unfolded)",
            "Wide gallery and smooth fold/unfold transitions",
          ],
        },
        {
          category: "LiDAR iPad Pro",
          items: [
            "iPad Pro 11″ (2nd gen, 2020) and later",
            "iPad Pro 12.9″ (4th gen, 2020) and later",
            "iPad Pro 13″ (M4) and later",
          ],
        },
      ],
      nonLidarNote:
        "Without LiDAR you can open your local gallery and settings. New scans require LiDAR and camera access.",
    },
    faq: {
      title: "Frequently asked questions",
      subtitle: "Clear answers about pricing, accuracy, privacy, and devices.",
      items: [
        {
          q: "How much does AI Scan 3D cost?",
          a: "AI Scan 3D is a one-time purchase. The App Store shows the price in your region. No subscription or in-app account is required.",
        },
        {
          q: "How accurate are CAD Assist dimensions?",
          a: "iPhone LiDAR delivers approximate geometric references ideal for CAD tracing and volume checks. In Object mode, the app isolates the object from its desk or floor instead of measuring the whole scene. Always confirm critical manufacturing tolerances with calipers.",
        },
        {
          q: "Why did STL files previously open tiny in slicers?",
          a: "STL stores no unit metadata and most slicers interpret values as millimetres. As of v1.0.6, AI Scan 3D writes STL in millimetres so a 10 cm part opens as 100 mm. OBJ, PLY, and USDZ remain in metres.",
        },
        {
          q: "Are my scans uploaded to any server?",
          a: "No. Capture, local storage, CAD analysis, file exports, and video rendering stay entirely on your device until you explicitly share an exported file.",
        },
        {
          q: "How do I scan shiny, transparent, or dark items?",
          a: "Infrared LiDAR struggles with glass, mirrors, and glossy black surfaces. Use even diffused light, apply removable matte tape if possible, and orbit slowly.",
        },
        {
          q: "Which languages does the app support?",
          a: "AI Scan 3D supports English, Spanish, French, Portuguese (Brazil), Japanese, and Simplified Chinese with instant in-app switching.",
        },
      ],
    },
    download: {
      title: "Download AI Scan 3D and start scanning",
      subtitle: "Scan the QR code from your LiDAR iPhone or iPad, or open the App Store link directly.",
      ctaPrimary: "Download on the App Store",
      ctaCopy: "Copy App Store link",
      copied: "Link copied to clipboard",
      qrHeading: "Open in the App Store",
      qrCaption: "Works with the built-in iOS and iPadOS Camera app.",
      qrAriaLabel: "Large QR code to download AI Scan 3D from the App Store",
      directLinkLabel: "Direct link:",
      specs: ["LiDAR", "iOS 17+", "One-time purchase", "No account", "On-device processing", "6 languages"],
    },
    footer: {
      tagline: "Scan with LiDAR and review your models on iPhone or iPad.",
      productHeading: "Product",
      resourcesHeading: "Resources",
      legalHeading: "Legal & support",
      supportLink: "Support center",
      privacyLink: "Privacy policy",
      appStoreLink: "View on App Store",
      externalSupport: "Public GitHub Pages mirror",
      rights: "All rights reserved.",
      madeBy: "Built by Alejandro Hernandez Mitre · NEXTECH.IA",
    },
    support: {
      backHome: "Back to AI Scan 3D",
      title: "AI Scan 3D Support",
      subtitle: "Help with LiDAR capture, saved scans, approximate CAD dimensions, and exports.",
      contactTitle: "Direct contact",
      contactBody:
        "Email bedr10_capacitacion@hotmail.com. You do not need to attach a scan to open a support request.",
      contactInclude: [
        "Your iPhone or iPad model.",
        "iOS/iPadOS version and AI Scan 3D version (e.g. 1.0.6).",
        "A short description of what happened or any error message shown.",
      ],
      emailButton: "Email support",
      troubleshootingTitle: "Quick troubleshooting",
      troubleshooting: [
        {
          title: "Camera does not start",
          body: "Check iOS Settings → AI Scan 3D to ensure Camera permission is enabled, and confirm your device includes a LiDAR Scanner.",
        },
        {
          title: "STL appears too small or large",
          body: "Check a known dimension on import. STL uses millimetres from 1.0.6 onward. If an older file opens a thousand times too small, set its source units to metres.",
        },
        {
          title: "Mesh holes on glass or glossy metal",
          body: "Use even lighting, reduce glare with temporary matte tape, and scan slowly at 30–150 cm.",
        },
        {
          title: "Scan stopped near max size",
          body: "Capture stops growing before the safe save limit so your work is preserved. Save and scan large spaces in sections.",
        },
      ],
      quickLinksTitle: "Helpful links",
      openExternal: "Open GitHub Pages support doc",
      privacyLink: "Read privacy policy",
      appStoreLink: "Open App Store",
    },
    privacy: {
      backHome: "Back to AI Scan 3D",
      title: "Privacy Policy",
      updated: "Last updated: December 28, 2026",
      summary:
        "Your scans, photos, room layouts, and measurements are processed and stored locally on your device. AI Scan 3D does not upload scans to the developer or remote AI services. You choose when to share an exported file.",
      sections: [
        {
          title: "1. Camera, LiDAR, Guided Photos & Room Recognition",
          body: [
            "AI Scan 3D (including version 1.0.6) uses camera images, LiDAR depth, ARKit tracking, on-device guided photo reconstruction (Apple Object Capture), and on-device room recognition (Apple RoomPlan) to reconstruct nearby objects and spaces. All processing stays on-device.",
            "Camera access is required for live scanning and can be revoked anytime in iOS/iPadOS Settings. No audio is recorded by the app.",
          ],
        },
        {
          title: "2. Local storage & system APIs",
          body: [
            "3D scan files, geometry and color sidecars, temporary working reconstruction images, room summaries, library metadata, and local preferences in UserDefaults stay in local app storage. File timestamps organize your local library and system uptime is read solely as a local elapsed-time watchdog while encoding rotating preview videos.",
            "Deleting a scan removes its local files. Deleting the app removes local storage. Files exported elsewhere remain managed in those destinations.",
          ],
        },
        {
          title: "3. Exporting & sharing",
          body: [
            "Exporting builds files locally (millimetre STL, OBJ, PLY, USDZ, isolated-object or full-scan meshes, CAD JSON profiles, and rotating MP4 videos). When using the iOS share sheet, you choose the destination. The developer receives no copy.",
          ],
        },
        {
          title: "4. No accounts, analytics, or tracking",
          body: [
            "AI Scan 3D has no account login, cloud sync, ad SDK, analytics SDK, or cross-app tracking. There are no in-app purchases or subscriptions in v1.0.6.",
          ],
        },
        {
          title: "5. Optional reminders",
          body: [
            "If enabled, daily scan reminders (7:00 AM and 7:00 PM) are scheduled locally with zero external push servers.",
          ],
        },
        {
          title: "6. Website & contact",
          body: [
            "This product website is hosted on Vercel with no ad trackers. Emails sent to bedr10_capacitacion@hotmail.com are used solely to respond to your support or privacy inquiry.",
          ],
        },
      ],
      contactLabel: "Privacy contact:",
      externalLink: "View mirror on GitHub Pages",
      supportLink: "Go to support",
    },
  },

  fr: {
    meta: {
      title: "AI Scan 3D — Scanner LiDAR 3D sur iPhone et iPad",
      description:
        "Numérisez des objets et des pièces avec le LiDAR de votre iPhone ou iPad. Apprenez à vérifier les dimensions et à choisir un format d’export dans AI Scan 3D.",
    },
    skipToContent: "Aller au contenu principal",
    nav: {
      features: "Fonctions",
      guide: "Guide",
      export: "Export",
      compatibility: "Compatibilité",
      support: "Support",
      download: "Télécharger",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      toggleThemeLight: "Passer au thème clair",
      toggleThemeDark: "Passer au thème sombre",
      languageLabel: "Langue",
    },
    hero: {
      chip: "LiDAR pour iPhone et iPad Pro · iOS 17+",
      qrAriaLabel: "Code QR pour télécharger AI Scan 3D sur l'App Store (id6762030292)",
      showcaseLabel: "Vues réelles de AI Scan 3D",
      playVideo: "Lire la démo",
      pauseVideo: "Mettre en pause",
      videoLabel: "Vidéo d'aperçu AI Scan 3D sur iPhone",
      tabs: [
        {
          id: "model",
          label: "Vue 3D",
          deviceTag: "Vue de l’objet",
          captionTitle: "Que contient le scan ?",
          captionBody: "Si la détection réussit, alternez entre Objet et Scan complet. Vérifiez si la table influence les dimensions approximatives dans l’assistant CAO.",
        },
        {
          id: "mesh",
          label: "Maillage",
          deviceTag: "Vue filaire",
          captionTitle: "Repérez les trous avant l’export",
          captionBody: "Zoomez sur un bord fin. Si le maillage est interrompu, reprenez la capture sous un autre angle. Passez au mode Points pour voir la répartition des sommets.",
        },
        {
          id: "share",
          label: "Exporter",
          deviceTag: "Options de partage",
          captionTitle: "Choisissez les éléments à partager",
          captionBody: "Choisissez OBJ, STL ou PLY pour partager uniquement l’objet détecté. Pour USDZ ou CAD JSON, choisissez le scan complet. Vérifiez le fichier avant l’envoi.",
        },
        {
          id: "iphone",
          label: "iPhone Pro",
          deviceTag: "iPhone 6.9″ · Mode Objet",
          captionTitle: "Un cadrage clair avant de scanner",
          captionBody: "Choisissez Objet ou Pièce, suivez les conseils de distance et lancez la capture en un geste.",
        },
        {
          id: "duo",
          label: "iPhone Duo",
          deviceTag: "Écran intérieur déplié",
          captionTitle: "Affichage deux colonnes",
          captionBody: "Modes, conseils et bouton d'action restent côte à côte sur grand écran pliable.",
        },
        {
          id: "gallery",
          label: "Galerie 3D",
          deviceTag: "Archive 100 % locale",
          captionTitle: "Bibliothèque hors ligne",
          captionBody: "Recherchez vos scans, vérifiez les triangles et la taille en Mo sans connexion.",
        },
        {
          id: "video",
          label: "Démo vidéo",
          deviceTag: "Aperçu · 15 s",
          captionTitle: "Découvrez les commandes",
          captionBody: "Repérez les modes de numérisation et les réglages utiles pour la prochaine capture.",
        },
      ],
    },
    benefits: {
      title: "Examinez l’objet sous tous les angles",
      subtitle: "Faites pivoter le modèle dans la galerie, repérez les zones manquantes et choisissez quoi partager. Aperçu du visualiseur de la version 1.0.6 en anglais.",
      privacy: "La capture et le traitement restent sur votre appareil. Vous choisissez les fichiers à partager.",
      languages: "L’app est disponible en six langues.",
    },
    guide: {
      title: "Comment utiliser AI Scan 3D",
      subtitle: "Commencez par un objet mat dont vous pouvez faire le tour. Repérez ensuite les surfaces à revoir.",
      steps: [
        {
          step: "01",
          title: "Choisissez le mode et les réglages",
          summary: "Ouvrez Scanner, choisissez Objet et autorisez la caméra. En 1.0.6, choisissez le scan LiDAR rapide pour cet exercice.",
          bullets: [
            "Mode Objet : pièces, boîtiers, objets du quotidien.",
            "Mode Pièce : murs, angles et références intérieures.",
            "Activez la texture couleur pour USDZ, OBJ et PLY.",
          ],
          recommendedSettingLabel: "Réglage initial conseillé",
          recommendedSettingValue: "Résolution Moyen · Décimation Moyenne",
        },
        {
          step: "02",
          title: "Tournez lentement à 30–150 cm",
          summary: "Gardez une distance régulière et une lumière homogène autour de la scène.",
          bullets: [
            "Utilisez une lumière uniforme et évitez de viser directement une fenêtre.",
            "Faites un tour à 360° plus une passe légèrement au-dessus.",
            "Terminez et donnez au scan un nom facile à retrouver dans la galerie.",
          ],
          recommendedSettingLabel: "Distance idéale",
          recommendedSettingValue: "30–150 cm de la surface",
        },
        {
          step: "03",
          title: "Vérifiez maillage et mesures CAO",
          summary: "Inspectez les zones sensibles dans la galerie avant d'exporter.",
          bullets: [
            "Comparez les modes Solide, Filaire et Points.",
            "Consultez le score CAO et les dimensions approximatives.",
            "Testez l'échelle réelle avec AR Quick Look.",
          ],
          recommendedSettingLabel: "Dernier contrôle",
          recommendedSettingValue: "Comparez une dimension à l’objet réel",
        },
        {
          step: "04",
          title: "Exportez au bon format",
          summary: "Partagez via AirDrop, Fichiers ou e-mail en 5 formats ou vidéo 360°.",
          bullets: [
            "Vérifiez l’échelle du STL. Le fichier est en millimètres depuis la version 1.0.6.",
            "USDZ pour AR Quick Look et CAD JSON pour documenter.",
            "Qualité ajustable (Basse 25 %, Moyenne 60 %, Haute 100 %).",
          ],
          recommendedSettingLabel: "Impression 3D",
          recommendedSettingValue: "STL · Haute qualité (100 %)",
        },
      ],
      settingsTitle: "Rôle de chaque réglage",
      settingsSubtitle: "ARKit fixe la densité LiDAR brute ; ces options pilotent lissage, couleur et triangles.",
      settingsColumns: {
        setting: "Réglage",
        options: "Options",
        effect: "Effet réel",
      },
      settingsRows: [
        {
          name: "Résolution",
          values: "Basse · Moyenne · Haute · Ultra",
          effect: "Passe de 5 à 1 lissage Taubin et réduit l'intervalle couleur de 0,5 s à 0,1 s.",
        },
        {
          name: "Décimation",
          values: "Aucune · Basse · Moyenne · Haute",
          effect: "Conserve 100 %, 75 %, 50 % ou 25 % des triangles en protégeant contours et trous.",
        },
        {
          name: "Capture de texture",
          values: "Activée / Désactivée",
          effect: "Ajoute la couleur caméra pour USDZ, OBJ, PLY et vidéos.",
        },
        {
          name: "Qualité d'export",
          values: "Basse · Moyenne · Haute",
          effect: "Adapte le poids exporté (25 %, 60 %, 100 %) sans altérer l'original.",
        },
      ],
    },
    exports: {
      title: "Cinq formats pour chaque workflow 3D",
      subtitle: "Sélectionnez un format pour vérifier unités, logiciels et aperçu technique.",
      unitsLabel: "Unités",
      bestForLabel: "Idéal pour",
      qualityLabel: "Qualité conseillée",
      softwareLabel: "Compatible avec",
      formats: [
        {
          id: "stl",
          name: "STL",
          ext: ".stl",
          tagline: "Standard binaire d'impression 3D à taille réelle.",
          units: "Millimètres dès la version 1.0.6",
          bestFor: "Slicers, supports et prototypes.",
          qualityNote: "Qualité Haute (100 %) conseillée.",
          details: [
            "À partir de la version 1.0.6, le STL passe des mètres aux millimètres.",
            "Vérifiez que le maillage est fermé avant l’impression.",
            "Une pièce de 10 cm doit mesurer 100 mm dans le trancheur.",
          ],
          software: ["Bambu Studio", "PrusaSlicer", "Cura", "OrcaSlicer", "Fusion 360"],
          previewLabel: "Conversion d'échelle STL",
          previewCode: `height_m  = 0.104 m  ->  104.0 mm
width_m   = 0.096 m  ->   96.0 mm
depth_m   = 0.084 m  ->   84.0 mm`,
        },
        {
          id: "usdz",
          name: "USDZ",
          ext: ".usdz",
          tagline: "Format Apple prêt pour AR Quick Look.",
          units: "Mètres (m)",
          bestFor: "Aperçu AR instantané sur iPhone, iPad et Mac.",
          qualityNote: "Qualité Moyenne (60 %) idéale pour le partage.",
          details: [
            "Ouverture directe dans Fichiers et Messages.",
            "Échelle métrique et couleurs conservées.",
            "Parfait pour présenter un objet grandeur nature.",
          ],
          software: ["AR Quick Look", "Reality Composer", "Blender", "Xcode"],
          previewLabel: "Propriétés USDZ",
          previewCode: `format   : USDZ
units    : meters
ar_ready : true (Quick Look)`,
        },
        {
          id: "obj",
          name: "OBJ",
          ext: ".obj",
          tagline: "Maillage universel compatible CAO et 3D.",
          units: "Mètres (m)",
          bestFor: "Retopologie, sculpture et référence CAO.",
          qualityNote: "Qualité Haute (100 %) recommandée.",
          details: [
            "Compatible macOS, Windows et Linux.",
            "Inclut sommets, normales et couleurs.",
            "Simple à importer dans Blender ou Rhino.",
          ],
          software: ["Blender", "Rhino", "Shapr3D", "SolidWorks", "MeshLab"],
          previewLabel: "Aperçu Wavefront OBJ",
          previewCode: `# AI Scan 3D (units: meters)
v 0.0482 0.0000 -0.0419 0.72 0.68 0.64
vn 0.8920 0.0410 -0.4501
f 1//1 2//2 3//3`,
        },
        {
          id: "ply",
          name: "PLY",
          ext: ".ply",
          tagline: "Nuage de points avec couleur RGB.",
          units: "Mètres (m)",
          bestFor: "Inspection géométrique et scripts Python.",
          qualityNote: "Qualité Haute (100 %).",
          details: [
            "Stocke coordonnées, normales et RGB.",
            "Adapté à CloudCompare et Open3D.",
            "Compact pour l'analyse de surface.",
          ],
          software: ["CloudCompare", "MeshLab", "Open3D", "Blender", "Unity"],
          previewLabel: "En-tête PLY",
          previewCode: `ply
format ascii 1.0
element vertex 18420
property float x y z
property uchar red green blue
end_header`,
        },
        {
          id: "cad",
          name: "CAD JSON",
          ext: ".json",
          tagline: "Profil technique généré localement.",
          units: "Mètres (m) + notes",
          bestFor: "Documentation, QA et pipelines CAO.",
          qualityNote: "Instantané depuis .scangeom.",
          details: [
            "Schéma réel de CADAnalysisService.swift.",
            "Inclut source de mesure et complexité.",
            "Rappelle de vérifier les cotes critiques.",
          ],
          software: ["Python", "Docs", "Pipelines CAO", "Fusion 360"],
          previewLabel: "Schéma CAD JSON",
          previewCode: `{
  "scanName": "Tasse",
  "mode": "object",
  "score": 86,
  "grade": "excellent",
  "dimensions": {
    "widthMeters": 0.096,
    "heightMeters": 0.104,
    "depthMeters": 0.084
  }
}`,
        },
      ],
    },
    compatibility: {
      title: "Prérequis et appareils compatibles",
      subtitle: "Fonctionne avec le scanner LiDAR matériel d'Apple et ARKit.",
      reqTitle: "Configuration minimale",
      reqBody: "iOS 17.0 ou iPadOS 17.0+. Le scan en direct nécessite un appareil équipé d'un capteur LiDAR.",
      groups: [
        {
          category: "iPhone Pro LiDAR",
          items: [
            "iPhone 12 Pro / 12 Pro Max",
            "iPhone 13 Pro / 13 Pro Max",
            "iPhone 14 Pro / 14 Pro Max",
            "iPhone 15 Pro / 15 Pro Max",
            "iPhone 16 Pro / 16 Pro Max",
            "iPhone 17 Pro / 17 Pro Max",
          ],
        },
        {
          category: "iPhone Duo",
          items: [
            "Écran externe adapté (plié)",
            "Double colonne dépliée",
            "Galerie large fluide",
          ],
        },
        {
          category: "iPad Pro LiDAR",
          items: [
            "iPad Pro 11″ (2e gén., 2020) et plus récents",
            "iPad Pro 12,9″ (4e gén., 2020) et plus récents",
            "iPad Pro 13″ (M4) et plus récents",
          ],
        },
      ],
      nonLidarNote:
        "Les appareils sans LiDAR peuvent ouvrir l'app et consulter des scans existants, mais pas capturer en direct.",
    },
    faq: {
      title: "Questions fréquentes",
      subtitle: "Prix, précision, confidentialité et compatibilité.",
      items: [
        { q: "Combien coûte AI Scan 3D ?", a: "Vous achetez l’app une seule fois. Consultez le prix de votre région sur l’App Store. Aucun abonnement ni compte dans l’app n’est nécessaire." },
        { q: "Quelle est la précision CAO ?", a: "Dimensions approximatives issues du LiDAR, idéales comme référence. Vérifiez toujours les tolérances critiques au pied à coulisse." },
        { q: "Pourquoi le STL est-il désormais en millimètres ?", a: "Dès la version 1.0.6, le STL est en millimètres. Vérifiez que 10 cm donnent 100 mm dans le trancheur." },
        { q: "Mes scans quittent-ils l'appareil ?", a: "Non, tout reste local jusqu'à ce que vous partagiez volontairement un export." },
        { q: "Comment scanner du verre ou du métal brillant ?", a: "Appliquez un ruban mat temporaire et scannez lentement avec un éclairage uniforme." },
        { q: "Quelles langues sont disponibles ?", a: "Anglais, espagnol, français, portugais (Brésil), japonais et chinois simplifié." },
      ],
    },
    download: {
      title: "Téléchargez AI Scan 3D",
      subtitle: "Scannez ce QR code ou ouvrez l'App Store directement.",
      ctaPrimary: "Télécharger sur l'App Store",
      ctaCopy: "Copier le lien App Store",
      copied: "Lien copié",
      qrHeading: "Ouvrir dans l’App Store",
      qrCaption: "Compatible avec l'app Appareil photo iOS / iPadOS.",
      qrAriaLabel: "Grand code QR pour télécharger AI Scan 3D sur l'App Store",
      directLinkLabel: "Lien direct :",
      specs: ["LiDAR", "iOS 17+", "Achat unique", "Sans compte", "Traitement local", "6 langues"],
    },
    footer: {
      tagline: "Numérisez avec le LiDAR et consultez vos modèles sur iPhone ou iPad.",
      productHeading: "Produit",
      resourcesHeading: "Ressources",
      legalHeading: "Légal & support",
      supportLink: "Support",
      privacyLink: "Confidentialité",
      appStoreLink: "Voir sur l'App Store",
      externalSupport: "Miroir GitHub Pages",
      rights: "Tous droits réservés.",
      madeBy: "Développé par Alejandro Hernandez Mitre · NEXTECH.IA",
    },
    support: {
      backHome: "Retour à AI Scan 3D",
      title: "Support AI Scan 3D",
      subtitle: "Aide sur la capture LiDAR, les exports et la bibliothèque locale.",
      contactTitle: "Contact direct",
      contactBody: "Écrivez à bedr10_capacitacion@hotmail.com.",
      contactInclude: ["Modèle d'iPhone ou d'iPad.", "Version iOS et AI Scan 3D.", "Description courte du problème."],
      emailButton: "Envoyer un e-mail",
      troubleshootingTitle: "Dépannage rapide",
      troubleshooting: [
        { title: "Caméra inactive", body: "Vérifiez l'autorisation Caméra dans Réglages iOS et la présence du capteur LiDAR." },
        { title: "Échelle STL incorrecte", body: "Vérifiez une dimension connue. Depuis la version 1.0.6, les STL sont en millimètres. Si un ancien fichier apparaît mille fois trop petit, indiquez le mètre comme unité source." },
        { title: "Trous sur surfaces brillantes", body: "Éclairez uniformément et utilisez un ruban mat temporaire." },
        { title: "Arrêt limite de taille", body: "L'app protège le scan avant la limite de sauvegarde ; découpez les grandes pièces." },
      ],
      quickLinksTitle: "Liens utiles",
      openExternal: "Ouvrir le support GitHub Pages",
      privacyLink: "Politique de confidentialité",
      appStoreLink: "App Store",
    },
    privacy: {
      backHome: "Retour à AI Scan 3D",
      title: "Politique de confidentialité",
      updated: "Dernière mise à jour : 28 décembre 2026",
      summary: "Vos scans, photos, plans de pièce et mesures sont traités et stockés uniquement sur votre appareil (v1.0.6).",
      sections: [
        { title: "1. Caméra, LiDAR, Object Capture et RoomPlan", body: ["Traitement 100 % local sur l'appareil (ARKit, reconstruction photo guidée et reconnaissance de pièces). Accès caméra révocable dans Réglages iOS ; aucun son n'est enregistré."] },
        { title: "2. Stockage local et API système", body: ["Modèles 3D, couleurs, résumés de pièces et préférences UserDefaults restent dans le stockage local. Horodatages utilisés pour la bibliothèque et temps de fonctionnement système utilisé uniquement pour le contrôle local du délai d'export vidéo."] },
        { title: "3. Exportation et partage", body: ["Exports générés localement (STL en mm, OBJ, PLY, USDZ, objet isolé ou scan complet, CAD JSON et vidéo MP4). Vous choisissez la destination via la feuille de partage iOS."] },
        { title: "4. Sans compte ni suivi", body: ["Aucune publicité, analytique, synchronisation cloud propriétaire ni abonnement dans la v1.0.6."] },
        { title: "5. Rappels locaux", body: ["Rappels quotidiens facultatifs (7 h et 19 h) programmés localement sur l'appareil."] },
        { title: "6. Site et contact", body: ["Hébergé sur Vercel sans pistage publicitaire. Contact : bedr10_capacitacion@hotmail.com."] },
      ],
      contactLabel: "Contact :",
      externalLink: "Voir sur GitHub Pages",
      supportLink: "Support",
    },
  },
};
