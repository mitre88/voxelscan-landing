export type Lang = "en" | "fr" | "es";

export const translations = {
  en: {
    nav: {
      features: "Features",
      howItWorks: "How It Works",
      export: "Export",
      compatibility: "Compatibility",
      download: "Download Free",
    },
    hero: {
      badge: "Powered by LiDAR + ARKit + Metal",
      headline1: "Your iPhone",
      headline2: "is a 3D Scanner.",
      description:
        "Professional-grade 3D scanning in your pocket. Capture any object or room with LiDAR precision and export to USDZ, OBJ, STL, PLY — no hardware required.",
      downloadFree: "Download Free",
      seeFeatures: "See Features",
      statAppStore: "App Store",
      statExport: "Export formats",
      statLanguages: "Languages",
    },
    features: {
      badge: "Everything you need",
      heading1: "Professional tools.",
      heading2: "Zero compromise.",
      description:
        "VoxelScan packs the full feature set of dedicated 3D scanning hardware into your iPhone — powered by Apple Silicon and LiDAR.",
      items: [
        {
          title: "Real-Time LiDAR 3D Scanning",
          description:
            "Leverage your iPhone's LiDAR sensor to capture millimeter-accurate 3D data of any object or space in real time.",
        },
        {
          title: "Live Mesh Visualization",
          description:
            "Watch the 3D mesh materialize on your camera in real time — see every polygon form as you scan.",
        },
        {
          title: "Multiple Scan Modes",
          description:
            "Object mode for precise item capture. Room mode for full interior spaces. Each mode optimized for its use case.",
        },
        {
          title: "3D Model Viewer",
          description:
            "Interactive viewer with three visualization modes: Solid shaded, Wireframe overlay, and Point Cloud. Inspect every detail.",
        },
        {
          title: "Export Anywhere",
          description:
            "Export to USDZ for Apple AR, OBJ for 3D software, STL for 3D printing, PLY for research and point cloud tools.",
        },
        {
          title: "AR Quick Look",
          description:
            "Preview any scan in augmented reality with one tap. Place 3D models in your real world before exporting.",
        },
      ],
    },
    howItWorks: {
      badge: "Simple process",
      heading1: "Scan in",
      heading2: "3 steps.",
      description:
        "From idea to 3D model in minutes. No calibration, no setup, no expertise required.",
      steps: [
        {
          title: "Point your iPhone",
          description:
            "Open VoxelScan, select Object or Room mode, and point your iPhone's camera at what you want to capture. The LiDAR sensor activates instantly.",
        },
        {
          title: "Watch the mesh build",
          description:
            "Move slowly around the subject. Watch in real time as thousands of 3D points populate the mesh on your screen. Green means captured, scanning continues until complete.",
        },
        {
          title: "Export and share",
          description:
            "Tap export and choose your format: USDZ for AR, OBJ for 3D editing, STL for printing, PLY for advanced tools. Share directly to any app.",
        },
      ],
    },
    scanModes: {
      badge: "Scan modes",
      heading1: "Built for every",
      heading2: "scanning need.",
      description: "Two specialized modes, each optimized for its environment and use case.",
      objectMode: {
        badge: "Mode 1",
        title: "Object Mode",
        description:
          "Precision scanning for individual objects. Perfect for artifacts, products, furniture, sculptures, and anything you can walk around. Captures fine detail with full 360° coverage.",
        features: [
          "High-density point cloud up to 1M points",
          "Auto-cropping to isolate the subject",
          "Texture capture for realistic materials",
          "Export-ready for 3D printing (STL/OBJ)",
        ],
        bestFor: "Best for:",
        tags: ["3D Printing", "AR/VR", "Design"],
      },
      roomMode: {
        badge: "Mode 2",
        title: "Room Mode",
        description:
          "Full-space capture for interior environments. Scan entire rooms, offices, and buildings. Get accurate floor plans, ceiling heights, and spatial measurements — all in 3D.",
        features: [
          "Full room capture with wall detection",
          "Accurate spatial measurements",
          "Floor plan extraction",
          "Export for BIM and architectural tools",
        ],
        bestFor: "Best for:",
        tags: ["Architecture", "Real Estate", "Interior Design"],
      },
    },
    exportFormats: {
      badge: "4 export formats",
      heading1: "Export to",
      heading2: "any workflow.",
      description:
        "VoxelScan speaks every 3D language. Print, render, animate, or publish in AR — your scan works everywhere.",
      formats: [
        {
          name: "Apple AR Format",
          description:
            "The native Apple AR format. Share directly to Messages, Mail, or AR Quick Look. Opens in any Apple device instantly.",
        },
        {
          name: "Universal 3D",
          description:
            "Industry-standard 3D format. Import into Blender, Maya, Cinema 4D, ZBrush, or any professional 3D software.",
        },
        {
          name: "3D Printing",
          description:
            "The gold standard for 3D printing. Send directly to your slicer software — Bambu Studio, Cura, PrusaSlicer — and print.",
        },
        {
          name: "Point Cloud",
          description:
            "Full point cloud with color data. Ideal for research, scientific visualization, photogrammetry pipelines, and GIS tools.",
        },
      ],
    },
    voxy: {
      badge: "Meet your companion",
      heading1: "Say hello to",
      heading2: "Voxy.",
      p1: "Voxy is your kawaii voxel cube companion — an isometric little buddy who lives inside VoxelScan. He has a scanning beam eye that shoots cyan laser pulses, always ready to help you capture the world in 3D.",
      p2: "Voxy cheers you on during long scans, celebrates when you export a perfect model, and gives you tips when you need them. He is part guide, part cheerleader, part scanning wizard.",
      moods: ["Idle breathing", "Happy bounce", "Scan beam", "Thinking mode", "Excited spin"],
    },
    compatibility: {
      badge: "Device requirements",
      heading1: "LiDAR-equipped",
      heading2: "devices only.",
      description:
        "VoxelScan requires a LiDAR sensor for professional 3D scanning. Available exclusively on iPhone Pro and iPad Pro models.",
      requirementsTitle: "Minimum Requirements",
      requirementsDesc:
        "iPhone 12 Pro or later / iPad Pro 2020 or later — iOS 16.0+ required — LiDAR sensor mandatory for scanning",
      freeDownload: "Free Download",
    },
    testimonials: {
      badge: "4.9 on App Store",
      heading1: "Real people.",
      heading2: "Real scans.",
      description:
        "From professional studios to home workshops — VoxelScan is changing how people capture the physical world.",
      items: [
        {
          name: "Marcus Holden",
          role: "3D Artist & Freelancer",
          text: "I used to spend 3+ hours photogrammetry scanning a single object. VoxelScan does it in 10 minutes with comparable quality. For quick client mockups, this is an absolute game changer. The OBJ exports import cleanly into Blender with zero cleanup.",
        },
        {
          name: "Sofia Reyes",
          role: "Interior Designer, Studio Lumière",
          text: "Room mode is exactly what I needed. I scan client spaces on-site and have accurate measurements before I leave. My team pulls the USDZ files into our AR workflow to visualize furniture placement. We closed three contracts this month using VoxelScan presentations.",
        },
        {
          name: "Dave Kowalski",
          role: "3D Printing Hobbyist",
          text: "Finally an app that actually exports print-ready STLs. I scanned my kid's Lego creations and they printed perfectly on the first try — no mesh errors, no weird artifacts. The STL quality from my iPhone 15 Pro is genuinely impressive. Worth every penny (it is free).",
        },
      ],
    },
    download: {
      heading1: "Start scanning",
      heading2: "today.",
      description:
        "Download VoxelScan free. No subscription, no watermarks, no gimmicks. Just professional 3D scanning on the device in your pocket.",
      appStoreAlt: "Download on the App Store",
      stat1: "4.9 App Store",
      stat2: "iOS 16.0+",
      stat3: "Free — no subscription",
      stat4: "5 languages",
    },
    footer: {
      brandDesc:
        "Turn your iPhone into a professional 3D scanner. Built with ARKit, LiDAR, and Metal for maximum precision.",
      appTitle: "App",
      legalTitle: "Legal & Support",
      links: {
        features: "Features",
        howItWorks: "How It Works",
        exportFormats: "Export Formats",
        compatibility: "Compatibility",
        download: "Download",
        privacy: "Privacy Policy",
        support: "Support",
      },
      copyright: "© 2026 Nextechia. All rights reserved.",
      madeWith: "Made with LiDAR and love for the 3D community.",
    },
  },

  fr: {
    nav: {
      features: "Fonctionnalités",
      howItWorks: "Comment ça marche",
      export: "Export",
      compatibility: "Compatibilité",
      download: "Télécharger",
    },
    hero: {
      badge: "Propulsé par LiDAR + ARKit + Metal",
      headline1: "Votre iPhone",
      headline2: "est un scanner 3D.",
      description:
        "Scan 3D professionnel dans votre poche. Capturez objets et espaces avec la précision LiDAR et exportez en USDZ, OBJ, STL, PLY — sans matériel supplémentaire.",
      downloadFree: "Télécharger",
      seeFeatures: "Voir les fonctionnalités",
      statAppStore: "App Store",
      statExport: "Formats d'export",
      statLanguages: "Langues",
    },
    features: {
      badge: "Tout ce dont vous avez besoin",
      heading1: "Outils professionnels.",
      heading2: "Zéro compromis.",
      description:
        "VoxelScan intègre toutes les fonctionnalités d'un scanner 3D dédié dans votre iPhone — propulsé par Apple Silicon et LiDAR.",
      items: [
        {
          title: "Scan 3D LiDAR en temps réel",
          description:
            "Utilisez le capteur LiDAR de votre iPhone pour capturer des données 3D millimétriques de n'importe quel objet ou espace en temps réel.",
        },
        {
          title: "Visualisation de maillage en direct",
          description:
            "Regardez le maillage 3D se matérialiser sur votre caméra en temps réel — voyez chaque polygone se former pendant le scan.",
        },
        {
          title: "Modes de scan multiples",
          description:
            "Mode objet pour la capture précise d'éléments. Mode pièce pour les espaces intérieurs. Chaque mode optimisé pour son usage.",
        },
        {
          title: "Visionneuse 3D",
          description:
            "Visionneuse interactive avec trois modes : Solide, Filaire et Nuage de points. Inspectez chaque détail.",
        },
        {
          title: "Export universel",
          description:
            "Exportez en USDZ pour AR Apple, OBJ pour logiciels 3D, STL pour impression 3D, PLY pour la recherche et les nuages de points.",
        },
        {
          title: "AR Quick Look",
          description:
            "Prévisualisez n'importe quel scan en réalité augmentée en un tap. Placez des modèles 3D dans votre environnement réel avant d'exporter.",
        },
      ],
    },
    howItWorks: {
      badge: "Processus simple",
      heading1: "Scannez en",
      heading2: "3 étapes.",
      description:
        "De l'idée au modèle 3D en quelques minutes. Pas d'étalonnage, pas de configuration, pas d'expertise requise.",
      steps: [
        {
          title: "Pointez votre iPhone",
          description:
            "Ouvrez VoxelScan, sélectionnez le mode Objet ou Pièce, et pointez la caméra de votre iPhone vers ce que vous souhaitez capturer. Le capteur LiDAR s'active instantanément.",
        },
        {
          title: "Regardez la maille se construire",
          description:
            "Déplacez-vous lentement autour du sujet. Regardez en temps réel des milliers de points 3D remplir la maille à l'écran. Le vert signifie capturé, le scan continue jusqu'à la fin.",
        },
        {
          title: "Exportez et partagez",
          description:
            "Appuyez sur exporter et choisissez votre format : USDZ pour AR, OBJ pour l'édition 3D, STL pour l'impression, PLY pour les outils avancés. Partagez directement vers n'importe quelle app.",
        },
      ],
    },
    scanModes: {
      badge: "Modes de scan",
      heading1: "Conçu pour chaque",
      heading2: "besoin de scan.",
      description: "Deux modes spécialisés, chacun optimisé pour son environnement et son usage.",
      objectMode: {
        badge: "Mode 1",
        title: "Mode Objet",
        description:
          "Scan de précision pour objets individuels. Parfait pour les artefacts, produits, meubles, sculptures, et tout ce autour de quoi vous pouvez marcher. Capture les détails fins avec une couverture 360° complète.",
        features: [
          "Nuage de points haute densité jusqu'à 1M de points",
          "Recadrage automatique pour isoler le sujet",
          "Capture de texture pour des matériaux réalistes",
          "Prêt à l'export pour impression 3D (STL/OBJ)",
        ],
        bestFor: "Idéal pour :",
        tags: ["Impression 3D", "AR/VR", "Design"],
      },
      roomMode: {
        badge: "Mode 2",
        title: "Mode Pièce",
        description:
          "Capture d'espace complet pour les environnements intérieurs. Scannez pièces entières, bureaux et bâtiments. Obtenez des plans précis, des hauteurs de plafond et des mesures spatiales — en 3D.",
        features: [
          "Capture complète de pièce avec détection des murs",
          "Mesures spatiales précises",
          "Extraction de plans au sol",
          "Export pour outils BIM et architecturaux",
        ],
        bestFor: "Idéal pour :",
        tags: ["Architecture", "Immobilier", "Design intérieur"],
      },
    },
    exportFormats: {
      badge: "4 formats d'export",
      heading1: "Exportez vers",
      heading2: "n'importe quel workflow.",
      description:
        "VoxelScan parle tous les langages 3D. Imprimez, rendez, animez ou publiez en AR — votre scan fonctionne partout.",
      formats: [
        {
          name: "Format AR Apple",
          description:
            "Le format AR natif d'Apple. Partagez directement vers Messages, Mail ou AR Quick Look. S'ouvre instantanément sur tout appareil Apple.",
        },
        {
          name: "3D Universel",
          description:
            "Format 3D standard de l'industrie. Importez dans Blender, Maya, Cinema 4D, ZBrush, ou tout logiciel 3D professionnel.",
        },
        {
          name: "Impression 3D",
          description:
            "La référence pour l'impression 3D. Envoyez directement à votre slicer — Bambu Studio, Cura, PrusaSlicer — et imprimez.",
        },
        {
          name: "Nuage de points",
          description:
            "Nuage de points complet avec données de couleur. Idéal pour la recherche, la visualisation scientifique, la photogrammétrie et les outils SIG.",
        },
      ],
    },
    voxy: {
      badge: "Rencontrez votre compagnon",
      heading1: "Dites bonjour à",
      heading2: "Voxy.",
      p1: "Voxy est votre compagnon cube voxel kawaii — un petit ami isométrique qui vit dans VoxelScan. Il a un œil-faisceau scanner qui tire des impulsions laser cyan, toujours prêt à vous aider à capturer le monde en 3D.",
      p2: "Voxy vous encourage pendant les longs scans, célèbre quand vous exportez un modèle parfait, et vous donne des conseils quand vous en avez besoin. Il est à la fois guide, supporter et magicien du scan.",
      moods: ["Respiration au repos", "Rebond joyeux", "Faisceau scan", "Mode réflexion", "Rotation excitée"],
    },
    compatibility: {
      badge: "Configuration requise",
      heading1: "Appareils équipés",
      heading2: "LiDAR uniquement.",
      description:
        "VoxelScan nécessite un capteur LiDAR pour le scan 3D professionnel. Disponible exclusivement sur iPhone Pro et iPad Pro.",
      requirementsTitle: "Configuration minimale",
      requirementsDesc:
        "iPhone 12 Pro ou ultérieur / iPad Pro 2020 ou ultérieur — iOS 16.0+ requis — Capteur LiDAR obligatoire pour le scan",
      freeDownload: "Téléchargement gratuit",
    },
    testimonials: {
      badge: "4,9 sur l'App Store",
      heading1: "Des vraies personnes.",
      heading2: "De vrais scans.",
      description:
        "Des studios professionnels aux ateliers amateurs — VoxelScan change la façon dont les gens capturent le monde physique.",
      items: [
        {
          name: "Marcus Holden",
          role: "Artiste 3D & Freelance",
          text: "Je passais 3+ heures à scanner un seul objet par photogrammétrie. VoxelScan le fait en 10 minutes avec une qualité comparable. Pour les maquettes clients rapides, c'est un vrai changement de jeu. Les exports OBJ s'importent proprement dans Blender sans aucun nettoyage.",
        },
        {
          name: "Sofia Reyes",
          role: "Designer d'intérieur, Studio Lumière",
          text: "Le mode pièce est exactement ce dont j'avais besoin. Je scanne les espaces clients sur site et j'ai des mesures précises avant de partir. Mon équipe importe les fichiers USDZ dans notre workflow AR pour visualiser le placement des meubles. Nous avons conclu trois contrats ce mois-ci grâce à VoxelScan.",
        },
        {
          name: "Dave Kowalski",
          role: "Passionné d'impression 3D",
          text: "Enfin une app qui exporte vraiment des STL prêts à imprimer. J'ai scanné les créations Lego de mon fils et elles se sont imprimées parfaitement du premier coup — pas d'erreurs de maillage, pas d'artefacts. La qualité STL de mon iPhone 15 Pro est vraiment impressionnante.",
        },
      ],
    },
    download: {
      heading1: "Commencez à scanner",
      heading2: "aujourd'hui.",
      description:
        "Téléchargez VoxelScan gratuitement. Pas d'abonnement, pas de filigrane, pas de gimmick. Juste un scan 3D professionnel sur l'appareil dans votre poche.",
      appStoreAlt: "Télécharger sur l'App Store",
      stat1: "4,9 App Store",
      stat2: "iOS 16.0+",
      stat3: "Gratuit — sans abonnement",
      stat4: "5 langues",
    },
    footer: {
      brandDesc:
        "Transformez votre iPhone en scanner 3D professionnel. Conçu avec ARKit, LiDAR et Metal pour une précision maximale.",
      appTitle: "Application",
      legalTitle: "Légal & Support",
      links: {
        features: "Fonctionnalités",
        howItWorks: "Comment ça marche",
        exportFormats: "Formats d'export",
        compatibility: "Compatibilité",
        download: "Télécharger",
        privacy: "Politique de confidentialité",
        support: "Support",
      },
      copyright: "© 2026 Nextechia. Tous droits réservés.",
      madeWith: "Fait avec LiDAR et amour pour la communauté 3D.",
    },
  },

  es: {
    nav: {
      features: "Características",
      howItWorks: "Cómo funciona",
      export: "Exportar",
      compatibility: "Compatibilidad",
      download: "Descargar gratis",
    },
    hero: {
      badge: "Impulsado por LiDAR + ARKit + Metal",
      headline1: "Tu iPhone",
      headline2: "es un escáner 3D.",
      description:
        "Escaneo 3D profesional en tu bolsillo. Captura objetos y habitaciones con precisión LiDAR y exporta a USDZ, OBJ, STL, PLY — sin hardware adicional.",
      downloadFree: "Descargar gratis",
      seeFeatures: "Ver características",
      statAppStore: "App Store",
      statExport: "Formatos de exportación",
      statLanguages: "Idiomas",
    },
    features: {
      badge: "Todo lo que necesitas",
      heading1: "Herramientas profesionales.",
      heading2: "Sin compromisos.",
      description:
        "VoxelScan integra todas las funciones de hardware de escaneo 3D dedicado en tu iPhone — impulsado por Apple Silicon y LiDAR.",
      items: [
        {
          title: "Escaneo 3D LiDAR en tiempo real",
          description:
            "Aprovecha el sensor LiDAR de tu iPhone para capturar datos 3D con precisión milimétrica de cualquier objeto o espacio en tiempo real.",
        },
        {
          title: "Visualización de malla en vivo",
          description:
            "Mira cómo la malla 3D se materializa en tu cámara en tiempo real — ve cada polígono formarse mientras escaneas.",
        },
        {
          title: "Múltiples modos de escaneo",
          description:
            "Modo objeto para captura precisa. Modo habitación para espacios interiores completos. Cada modo optimizado para su caso de uso.",
        },
        {
          title: "Visor de modelos 3D",
          description:
            "Visor interactivo con tres modos: Sólido, Malla alámbrica y Nube de puntos. Inspecciona cada detalle.",
        },
        {
          title: "Exporta a cualquier lugar",
          description:
            "Exporta a USDZ para AR de Apple, OBJ para software 3D, STL para impresión 3D, PLY para investigación y herramientas de nube de puntos.",
        },
        {
          title: "AR Quick Look",
          description:
            "Previsualiza cualquier escaneo en realidad aumentada con un toque. Coloca modelos 3D en tu mundo real antes de exportar.",
        },
      ],
    },
    howItWorks: {
      badge: "Proceso simple",
      heading1: "Escanea en",
      heading2: "3 pasos.",
      description:
        "De la idea al modelo 3D en minutos. Sin calibración, sin configuración, sin experiencia requerida.",
      steps: [
        {
          title: "Apunta tu iPhone",
          description:
            "Abre VoxelScan, selecciona el modo Objeto o Habitación, y apunta la cámara de tu iPhone a lo que quieres capturar. El sensor LiDAR se activa al instante.",
        },
        {
          title: "Observa cómo se construye la malla",
          description:
            "Muévete lentamente alrededor del sujeto. Observa en tiempo real cómo miles de puntos 3D llenan la malla en tu pantalla. Verde significa capturado, el escaneo continúa hasta completarse.",
        },
        {
          title: "Exporta y comparte",
          description:
            "Toca exportar y elige tu formato: USDZ para AR, OBJ para edición 3D, STL para impresión, PLY para herramientas avanzadas. Comparte directamente a cualquier app.",
        },
      ],
    },
    scanModes: {
      badge: "Modos de escaneo",
      heading1: "Diseñado para cada",
      heading2: "necesidad de escaneo.",
      description: "Dos modos especializados, cada uno optimizado para su entorno y caso de uso.",
      objectMode: {
        badge: "Modo 1",
        title: "Modo Objeto",
        description:
          "Escaneo de precisión para objetos individuales. Perfecto para artefactos, productos, muebles, esculturas y todo lo que puedas rodear. Captura detalles finos con cobertura 360° completa.",
        features: [
          "Nube de puntos de alta densidad hasta 1M de puntos",
          "Recorte automático para aislar el sujeto",
          "Captura de textura para materiales realistas",
          "Listo para exportar a impresión 3D (STL/OBJ)",
        ],
        bestFor: "Ideal para:",
        tags: ["Impresión 3D", "AR/VR", "Diseño"],
      },
      roomMode: {
        badge: "Modo 2",
        title: "Modo Habitación",
        description:
          "Captura de espacio completo para entornos interiores. Escanea habitaciones enteras, oficinas y edificios. Obtén planos de planta precisos, alturas de techo y medidas espaciales — todo en 3D.",
        features: [
          "Captura completa de habitación con detección de paredes",
          "Medidas espaciales precisas",
          "Extracción de planos de planta",
          "Exportación para herramientas BIM y arquitectónicas",
        ],
        bestFor: "Ideal para:",
        tags: ["Arquitectura", "Bienes raíces", "Diseño de interiores"],
      },
    },
    exportFormats: {
      badge: "4 formatos de exportación",
      heading1: "Exporta a",
      heading2: "cualquier flujo de trabajo.",
      description:
        "VoxelScan habla todos los idiomas 3D. Imprime, renderiza, anima o publica en AR — tu escaneo funciona en todas partes.",
      formats: [
        {
          name: "Formato AR de Apple",
          description:
            "El formato AR nativo de Apple. Comparte directamente a Mensajes, Mail o AR Quick Look. Se abre en cualquier dispositivo Apple al instante.",
        },
        {
          name: "3D Universal",
          description:
            "Formato 3D estándar de la industria. Importa en Blender, Maya, Cinema 4D, ZBrush, o cualquier software 3D profesional.",
        },
        {
          name: "Impresión 3D",
          description:
            "El estándar de oro para impresión 3D. Envía directamente a tu software slicer — Bambu Studio, Cura, PrusaSlicer — e imprime.",
        },
        {
          name: "Nube de puntos",
          description:
            "Nube de puntos completa con datos de color. Ideal para investigación, visualización científica, pipelines de fotogrametría y herramientas SIG.",
        },
      ],
    },
    voxy: {
      badge: "Conoce a tu compañero",
      heading1: "Saluda a",
      heading2: "Voxy.",
      p1: "Voxy es tu compañero cubo voxel kawaii — un pequeño amigo isométrico que vive dentro de VoxelScan. Tiene un ojo de haz escáner que dispara pulsos láser cyan, siempre listo para ayudarte a capturar el mundo en 3D.",
      p2: "Voxy te anima durante los escaneos largos, celebra cuando exportas un modelo perfecto y te da consejos cuando los necesitas. Es parte guía, parte animador, parte mago del escaneo.",
      moods: ["Respiración en reposo", "Salto feliz", "Haz de escaneo", "Modo pensativo", "Giro emocionado"],
    },
    compatibility: {
      badge: "Requisitos del dispositivo",
      heading1: "Solo dispositivos",
      heading2: "con LiDAR.",
      description:
        "VoxelScan requiere un sensor LiDAR para el escaneo 3D profesional. Disponible exclusivamente en modelos iPhone Pro y iPad Pro.",
      requirementsTitle: "Requisitos mínimos",
      requirementsDesc:
        "iPhone 12 Pro o posterior / iPad Pro 2020 o posterior — iOS 16.0+ requerido — Sensor LiDAR obligatorio para escanear",
      freeDownload: "Descarga gratuita",
    },
    testimonials: {
      badge: "4,9 en App Store",
      heading1: "Personas reales.",
      heading2: "Escaneos reales.",
      description:
        "Desde estudios profesionales hasta talleres caseros — VoxelScan está cambiando cómo la gente captura el mundo físico.",
      items: [
        {
          name: "Marcus Holden",
          role: "Artista 3D & Freelancer",
          text: "Solía pasar 3+ horas escaneando un solo objeto con fotogrametría. VoxelScan lo hace en 10 minutos con calidad comparable. Para maquetas rápidas de clientes, esto cambia absolutamente las reglas del juego. Los exports OBJ se importan limpios en Blender sin ninguna limpieza.",
        },
        {
          name: "Sofia Reyes",
          role: "Diseñadora de interiores, Studio Lumière",
          text: "El modo habitación es exactamente lo que necesitaba. Escaneo los espacios de los clientes in situ y tengo medidas precisas antes de irme. Mi equipo usa los archivos USDZ en nuestro flujo AR para visualizar la colocación de muebles. Cerramos tres contratos este mes usando presentaciones de VoxelScan.",
        },
        {
          name: "Dave Kowalski",
          role: "Aficionado a la impresión 3D",
          text: "Por fin una app que realmente exporta STLs listos para imprimir. Escaneé las creaciones Lego de mi hijo y se imprimieron perfectamente al primer intento — sin errores de malla, sin artefactos raros. La calidad STL de mi iPhone 15 Pro es genuinamente impresionante.",
        },
      ],
    },
    download: {
      heading1: "Empieza a escanear",
      heading2: "hoy.",
      description:
        "Descarga VoxelScan gratis. Sin suscripción, sin marcas de agua, sin trucos. Solo escaneo 3D profesional en el dispositivo de tu bolsillo.",
      appStoreAlt: "Descargar en el App Store",
      stat1: "4,9 App Store",
      stat2: "iOS 16.0+",
      stat3: "Gratis — sin suscripción",
      stat4: "5 idiomas",
    },
    footer: {
      brandDesc:
        "Convierte tu iPhone en un escáner 3D profesional. Construido con ARKit, LiDAR y Metal para máxima precisión.",
      appTitle: "App",
      legalTitle: "Legal y soporte",
      links: {
        features: "Características",
        howItWorks: "Cómo funciona",
        exportFormats: "Formatos de exportación",
        compatibility: "Compatibilidad",
        download: "Descargar",
        privacy: "Política de privacidad",
        support: "Soporte",
      },
      copyright: "© 2026 Nextechia. Todos los derechos reservados.",
      madeWith: "Hecho con LiDAR y amor para la comunidad 3D.",
    },
  },
};

export type Translations = typeof translations.en;
