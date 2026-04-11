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
    privacy: {
      metaTitle: "Privacy Policy — VoxelScan",
      metaDesc: "VoxelScan Privacy Policy. Learn how we handle your data.",
      backToHome: "← Back to home",
      title: "Privacy Policy",
      lastUpdated: "Last updated: April 9, 2026",
      s1: {
        title: "1. Introduction",
        body: 'Nextechia ("we", "our", or "us") operates the VoxelScan mobile application (the "App"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our App. Please read this policy carefully. If you disagree with its terms, please discontinue use of the App.',
      },
      s2: {
        title: "2. Information We Collect",
        intro:
          "VoxelScan is designed with privacy first. The App processes 3D scan data exclusively on your device using Apple's ARKit and LiDAR frameworks. We do not upload scan data to any server.",
        h1: "2.1 Data processed locally (never uploaded)",
        list1: [
          "LiDAR depth data and 3D point cloud data",
          "Camera frames during scanning sessions",
          "3D mesh geometry and topology",
          "Exported 3D model files (stored on your device)",
        ],
        h2: "2.2 Analytics data (anonymized)",
        list2: [
          "Crash reports and diagnostic data via Apple's built-in crash reporting (if enabled in iOS settings)",
          "Anonymous usage statistics (feature usage counts, session duration)",
          "Device model and iOS version for compatibility purposes",
        ],
        outro:
          "No personal identifiers are collected. Analytics data is anonymized before transmission and cannot be traced back to individual users.",
      },
      s3: {
        title: "3. Camera and LiDAR Access",
        body: "VoxelScan requires access to your device's camera and LiDAR sensor to provide 3D scanning functionality. Camera and LiDAR data are processed in real time on your device and are never transmitted to our servers. You can revoke camera access at any time in iOS Settings > VoxelScan > Camera.",
      },
      s4: {
        title: "4. Data Storage",
        body: "All 3D scan files and models are stored locally on your device. VoxelScan does not use cloud storage. You have full control over your scan files through the iOS Files app and through the export functionality within VoxelScan.",
      },
      s5: {
        title: "5. Third-Party Services",
        intro:
          "VoxelScan uses the following Apple frameworks that may be subject to Apple's privacy policies:",
        list: [
          "ARKit — Augmented Reality processing",
          "SceneKit — 3D rendering",
          "Metal — GPU-accelerated computation",
          "StoreKit — In-app purchases (if applicable)",
        ],
        outro:
          "We do not share data with any third-party analytics platforms, advertising networks, or data brokers.",
      },
      s6: {
        title: "6. Children's Privacy",
        body: "VoxelScan does not knowingly collect personal information from children under 13. The App is rated 4+ on the App Store and contains no user-generated content features, social features, or data collection targeting children.",
      },
      s7: {
        title: "7. Your Rights",
        intro:
          "Since VoxelScan processes all data locally on your device and collects only anonymized analytics, your rights include:",
        list: [
          "Revoking camera/LiDAR access at any time via iOS Settings",
          "Opting out of analytics via iOS Settings > Privacy > Analytics & Improvements",
          "Deleting all scan files through the App or iOS Files",
          "Uninstalling the App to remove all local data",
        ],
      },
      s8: {
        title: "8. Changes to This Policy",
        body: 'We may update this Privacy Policy periodically. We will notify you of significant changes through an in-app notice or by updating the "Last updated" date above. Continued use of the App after changes constitutes acceptance of the updated policy.',
      },
      s9: {
        title: "9. Contact Us",
        body: "For privacy-related questions or concerns, contact us at:",
        company: "Nextechia",
        emailLabel: "Email:",
      },
    },
    support: {
      metaTitle: "Support — VoxelScan",
      metaDesc: "Get help with VoxelScan. Contact support, FAQs, and troubleshooting.",
      backToHome: "← Back to home",
      title: "Support",
      description:
        "Need help with VoxelScan? We're here for you. Check the FAQ below or reach out directly.",
      emailTitle: "Email Support",
      emailResponse: "Response within 24 hours",
      faqTitle: "FAQ Below",
      faqSubtitle: "Common questions answered",
      faqInstant: "Instant answers",
      githubTitle: "GitHub Issues",
      githubLink: "Report a bug",
      githubSubtitle: "For technical issues",
      faqHeading: "Frequently Asked Questions",
      faqs: [
        {
          q: "Which devices support VoxelScan?",
          a: "VoxelScan requires a LiDAR sensor. Compatible devices: iPhone 12 Pro, 12 Pro Max, 13 Pro, 13 Pro Max, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max, 16 Pro, 16 Pro Max, and iPad Pro 2020 or later. iOS 16.0 or later required.",
        },
        {
          q: "Why is my scan incomplete or has holes?",
          a: "Holes usually appear when surfaces were not captured from all angles. Try scanning more slowly, move closer to reflective or dark surfaces, and ensure good lighting. Avoid scanning mirrors, glass, or highly polished metal as LiDAR may struggle with these materials.",
        },
        {
          q: "How do I export to STL for 3D printing?",
          a: "After completing a scan, open the scan in the viewer, tap the Share icon in the top-right corner, select Export, choose STL format, then tap Export. You can share the file directly to your computer via AirDrop, Files, or email.",
        },
        {
          q: "What is USDZ format and how do I use it?",
          a: "USDZ is Apple's augmented reality format. Export a scan as USDZ and share it via Messages, Mail, or AirDrop. The recipient can open it on any Apple device to view the 3D model in AR using AR Quick Look — no app required.",
        },
        {
          q: "My scan is taking too long, what can I do?",
          a: "Scan time depends on object complexity and size. For faster scans: use Object mode for smaller items, keep a steady pace (not too fast, not too slow), and ensure adequate lighting. Most object scans complete in 1-3 minutes.",
        },
        {
          q: "Can I edit or clean up my scans?",
          a: "VoxelScan focuses on capturing high-quality scans. For mesh editing, import your OBJ or PLY export into Blender (free), Meshmixer (free), or ZBrush. For 3D printing cleanup, MeshLab and Meshmixer work well.",
        },
        {
          q: "Is my scan data uploaded to any server?",
          a: "No. All scan processing happens entirely on your device. We never upload LiDAR data, camera frames, or 3D models to any server. Your scans are stored locally and fully under your control.",
        },
        {
          q: "The app crashes during scanning, what should I do?",
          a: "Try: (1) Restart your iPhone, (2) Ensure iOS is up to date, (3) Close other apps to free RAM before scanning, (4) For complex scans, ensure your device has at least 500MB free storage. If crashes persist, contact us with your device model and iOS version.",
        },
      ],
      stillNeedHelp: "Still can't find what you need?",
      contactBtn: "Contact Support",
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
    privacy: {
      metaTitle: "Politique de confidentialité — VoxelScan",
      metaDesc: "Politique de confidentialité de VoxelScan. Découvrez comment nous gérons vos données.",
      backToHome: "← Retour à l'accueil",
      title: "Politique de confidentialité",
      lastUpdated: "Dernière mise à jour : 9 avril 2026",
      s1: {
        title: "1. Introduction",
        body: 'Nextechia (« nous », « notre » ou « nos ») exploite l\'application mobile VoxelScan (l\'« Application »). Cette politique de confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous utilisez notre Application. Veuillez lire attentivement cette politique. Si vous n\'êtes pas d\'accord avec ses termes, veuillez cesser d\'utiliser l\'Application.',
      },
      s2: {
        title: "2. Informations que nous collectons",
        intro:
          "VoxelScan est conçu en privilégiant la confidentialité. L'application traite les données de scan 3D exclusivement sur votre appareil à l'aide des frameworks ARKit et LiDAR d'Apple. Nous ne téléchargeons aucune donnée de scan vers un serveur.",
        h1: "2.1 Données traitées localement (jamais téléchargées)",
        list1: [
          "Données de profondeur LiDAR et nuage de points 3D",
          "Images de la caméra pendant les sessions de scan",
          "Géométrie et topologie du maillage 3D",
          "Fichiers de modèles 3D exportés (stockés sur votre appareil)",
        ],
        h2: "2.2 Données analytiques (anonymisées)",
        list2: [
          "Rapports de plantage et données de diagnostic via le système de rapport de plantage intégré d'Apple (si activé dans les paramètres iOS)",
          "Statistiques d'utilisation anonymes (nombre d'utilisations des fonctionnalités, durée des sessions)",
          "Modèle d'appareil et version iOS à des fins de compatibilité",
        ],
        outro:
          "Aucun identifiant personnel n'est collecté. Les données analytiques sont anonymisées avant transmission et ne peuvent pas être retracées jusqu'à des utilisateurs individuels.",
      },
      s3: {
        title: "3. Accès à la caméra et au LiDAR",
        body: "VoxelScan nécessite l'accès à la caméra et au capteur LiDAR de votre appareil pour fournir la fonctionnalité de scan 3D. Les données de la caméra et du LiDAR sont traitées en temps réel sur votre appareil et ne sont jamais transmises à nos serveurs. Vous pouvez révoquer l'accès à la caméra à tout moment dans Réglages iOS > VoxelScan > Caméra.",
      },
      s4: {
        title: "4. Stockage des données",
        body: "Tous les fichiers et modèles de scan 3D sont stockés localement sur votre appareil. VoxelScan n'utilise pas de stockage cloud. Vous avez un contrôle total sur vos fichiers de scan via l'application Fichiers d'iOS et via la fonctionnalité d'export de VoxelScan.",
      },
      s5: {
        title: "5. Services tiers",
        intro:
          "VoxelScan utilise les frameworks Apple suivants qui peuvent être soumis aux politiques de confidentialité d'Apple :",
        list: [
          "ARKit — Traitement de réalité augmentée",
          "SceneKit — Rendu 3D",
          "Metal — Calcul accéléré par GPU",
          "StoreKit — Achats intégrés (le cas échéant)",
        ],
        outro:
          "Nous ne partageons aucune donnée avec des plateformes d'analyse tierces, des réseaux publicitaires ou des courtiers en données.",
      },
      s6: {
        title: "6. Confidentialité des enfants",
        body: "VoxelScan ne collecte pas sciemment d'informations personnelles auprès d'enfants de moins de 13 ans. L'application est classée 4+ sur l'App Store et ne contient aucune fonctionnalité de contenu généré par les utilisateurs, aucune fonctionnalité sociale, ni aucune collecte de données ciblant les enfants.",
      },
      s7: {
        title: "7. Vos droits",
        intro:
          "Étant donné que VoxelScan traite toutes les données localement sur votre appareil et ne collecte que des données analytiques anonymisées, vos droits incluent :",
        list: [
          "Révoquer l'accès à la caméra/LiDAR à tout moment via les Réglages iOS",
          "Désactiver les statistiques via Réglages iOS > Confidentialité > Analyse et améliorations",
          "Supprimer tous les fichiers de scan via l'application ou Fichiers iOS",
          "Désinstaller l'application pour supprimer toutes les données locales",
        ],
      },
      s8: {
        title: "8. Modifications de cette politique",
        body: "Nous pouvons mettre à jour cette politique de confidentialité périodiquement. Nous vous informerons des changements importants par un avis dans l'application ou en mettant à jour la date de « Dernière mise à jour » ci-dessus. L'utilisation continue de l'application après les modifications constitue une acceptation de la politique mise à jour.",
      },
      s9: {
        title: "9. Nous contacter",
        body: "Pour toute question ou préoccupation liée à la confidentialité, contactez-nous à :",
        company: "Nextechia",
        emailLabel: "Email :",
      },
    },
    support: {
      metaTitle: "Support — VoxelScan",
      metaDesc: "Obtenez de l'aide avec VoxelScan. Contactez le support, FAQ et dépannage.",
      backToHome: "← Retour à l'accueil",
      title: "Support",
      description:
        "Besoin d'aide avec VoxelScan ? Nous sommes là pour vous. Consultez la FAQ ci-dessous ou contactez-nous directement.",
      emailTitle: "Support par email",
      emailResponse: "Réponse sous 24 heures",
      faqTitle: "FAQ ci-dessous",
      faqSubtitle: "Questions courantes",
      faqInstant: "Réponses instantanées",
      githubTitle: "Issues GitHub",
      githubLink: "Signaler un bug",
      githubSubtitle: "Pour les problèmes techniques",
      faqHeading: "Questions fréquemment posées",
      faqs: [
        {
          q: "Quels appareils sont compatibles avec VoxelScan ?",
          a: "VoxelScan nécessite un capteur LiDAR. Appareils compatibles : iPhone 12 Pro, 12 Pro Max, 13 Pro, 13 Pro Max, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max, 16 Pro, 16 Pro Max, et iPad Pro 2020 ou ultérieur. iOS 16.0 ou ultérieur requis.",
        },
        {
          q: "Pourquoi mon scan est-il incomplet ou présente des trous ?",
          a: "Les trous apparaissent généralement lorsque les surfaces n'ont pas été capturées sous tous les angles. Essayez de scanner plus lentement, rapprochez-vous des surfaces réfléchissantes ou sombres, et assurez-vous d'avoir un bon éclairage. Évitez de scanner les miroirs, le verre ou les métaux très polis car le LiDAR peut avoir des difficultés avec ces matériaux.",
        },
        {
          q: "Comment exporter en STL pour l'impression 3D ?",
          a: "Après avoir terminé un scan, ouvrez le scan dans la visionneuse, appuyez sur l'icône de partage en haut à droite, sélectionnez Exporter, choisissez le format STL, puis appuyez sur Exporter. Vous pouvez partager le fichier directement vers votre ordinateur via AirDrop, Fichiers ou email.",
        },
        {
          q: "Qu'est-ce que le format USDZ et comment l'utiliser ?",
          a: "USDZ est le format de réalité augmentée d'Apple. Exportez un scan en USDZ et partagez-le via Messages, Mail ou AirDrop. Le destinataire peut l'ouvrir sur n'importe quel appareil Apple pour visualiser le modèle 3D en AR avec AR Quick Look — aucune application requise.",
        },
        {
          q: "Mon scan prend trop de temps, que puis-je faire ?",
          a: "Le temps de scan dépend de la complexité et de la taille de l'objet. Pour des scans plus rapides : utilisez le mode Objet pour les petits éléments, gardez un rythme régulier (ni trop rapide, ni trop lent), et assurez-vous d'avoir un éclairage adéquat. La plupart des scans d'objets se terminent en 1 à 3 minutes.",
        },
        {
          q: "Puis-je modifier ou nettoyer mes scans ?",
          a: "VoxelScan se concentre sur la capture de scans de haute qualité. Pour l'édition de maillage, importez votre export OBJ ou PLY dans Blender (gratuit), Meshmixer (gratuit) ou ZBrush. Pour le nettoyage en vue de l'impression 3D, MeshLab et Meshmixer fonctionnent bien.",
        },
        {
          q: "Mes données de scan sont-elles téléchargées sur un serveur ?",
          a: "Non. Tout le traitement des scans s'effectue entièrement sur votre appareil. Nous ne téléchargeons jamais de données LiDAR, d'images de caméra ou de modèles 3D vers un serveur. Vos scans sont stockés localement et entièrement sous votre contrôle.",
        },
        {
          q: "L'application plante pendant le scan, que dois-je faire ?",
          a: "Essayez : (1) Redémarrer votre iPhone, (2) Vérifier qu'iOS est à jour, (3) Fermer les autres applications pour libérer de la RAM avant de scanner, (4) Pour les scans complexes, assurez-vous que votre appareil dispose d'au moins 500 Mo de stockage libre. Si les plantages persistent, contactez-nous avec votre modèle d'appareil et votre version iOS.",
        },
      ],
      stillNeedHelp: "Vous ne trouvez toujours pas ce dont vous avez besoin ?",
      contactBtn: "Contacter le support",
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
    privacy: {
      metaTitle: "Política de privacidad — VoxelScan",
      metaDesc: "Política de privacidad de VoxelScan. Aprende cómo manejamos tus datos.",
      backToHome: "← Volver al inicio",
      title: "Política de privacidad",
      lastUpdated: "Última actualización: 9 de abril de 2026",
      s1: {
        title: "1. Introducción",
        body: 'Nextechia ("nosotros", "nuestro" o "nos") opera la aplicación móvil VoxelScan (la "Aplicación"). Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y protegemos tu información cuando usas nuestra Aplicación. Por favor, lee esta política cuidadosamente. Si no estás de acuerdo con sus términos, deja de usar la Aplicación.',
      },
      s2: {
        title: "2. Información que recopilamos",
        intro:
          "VoxelScan está diseñado priorizando la privacidad. La Aplicación procesa los datos de escaneo 3D exclusivamente en tu dispositivo usando los frameworks ARKit y LiDAR de Apple. No subimos datos de escaneo a ningún servidor.",
        h1: "2.1 Datos procesados localmente (nunca subidos)",
        list1: [
          "Datos de profundidad LiDAR y nube de puntos 3D",
          "Fotogramas de cámara durante las sesiones de escaneo",
          "Geometría y topología de la malla 3D",
          "Archivos de modelos 3D exportados (almacenados en tu dispositivo)",
        ],
        h2: "2.2 Datos analíticos (anónimos)",
        list2: [
          "Informes de fallos y datos de diagnóstico vía el sistema integrado de Apple (si está habilitado en los ajustes de iOS)",
          "Estadísticas de uso anónimas (recuentos de uso de funciones, duración de sesiones)",
          "Modelo de dispositivo y versión de iOS para fines de compatibilidad",
        ],
        outro:
          "No se recopilan identificadores personales. Los datos analíticos se anonimizan antes de la transmisión y no pueden rastrearse hasta usuarios individuales.",
      },
      s3: {
        title: "3. Acceso a cámara y LiDAR",
        body: "VoxelScan requiere acceso a la cámara y al sensor LiDAR de tu dispositivo para proporcionar la funcionalidad de escaneo 3D. Los datos de cámara y LiDAR se procesan en tiempo real en tu dispositivo y nunca se transmiten a nuestros servidores. Puedes revocar el acceso a la cámara en cualquier momento en Ajustes de iOS > VoxelScan > Cámara.",
      },
      s4: {
        title: "4. Almacenamiento de datos",
        body: "Todos los archivos y modelos de escaneo 3D se almacenan localmente en tu dispositivo. VoxelScan no usa almacenamiento en la nube. Tienes control total sobre tus archivos de escaneo a través de la app Archivos de iOS y mediante la funcionalidad de exportación dentro de VoxelScan.",
      },
      s5: {
        title: "5. Servicios de terceros",
        intro:
          "VoxelScan utiliza los siguientes frameworks de Apple que pueden estar sujetos a las políticas de privacidad de Apple:",
        list: [
          "ARKit — Procesamiento de realidad aumentada",
          "SceneKit — Renderizado 3D",
          "Metal — Computación acelerada por GPU",
          "StoreKit — Compras integradas (si aplica)",
        ],
        outro:
          "No compartimos datos con plataformas de análisis de terceros, redes publicitarias ni intermediarios de datos.",
      },
      s6: {
        title: "6. Privacidad de los niños",
        body: "VoxelScan no recopila a sabiendas información personal de niños menores de 13 años. La Aplicación tiene una clasificación de 4+ en la App Store y no contiene funciones de contenido generado por usuarios, funciones sociales ni recopilación de datos dirigida a niños.",
      },
      s7: {
        title: "7. Tus derechos",
        intro:
          "Dado que VoxelScan procesa todos los datos localmente en tu dispositivo y solo recopila datos analíticos anonimizados, tus derechos incluyen:",
        list: [
          "Revocar el acceso a cámara/LiDAR en cualquier momento vía Ajustes de iOS",
          "Optar por no participar en análisis vía Ajustes de iOS > Privacidad > Análisis y mejoras",
          "Eliminar todos los archivos de escaneo a través de la app o Archivos de iOS",
          "Desinstalar la Aplicación para eliminar todos los datos locales",
        ],
      },
      s8: {
        title: "8. Cambios a esta política",
        body: 'Podemos actualizar esta Política de Privacidad periódicamente. Te notificaremos los cambios significativos a través de un aviso en la app o actualizando la fecha de "Última actualización" arriba. El uso continuado de la Aplicación tras los cambios constituye la aceptación de la política actualizada.',
      },
      s9: {
        title: "9. Contáctanos",
        body: "Para preguntas o inquietudes relacionadas con la privacidad, contáctanos en:",
        company: "Nextechia",
        emailLabel: "Email:",
      },
    },
    support: {
      metaTitle: "Soporte — VoxelScan",
      metaDesc: "Obtén ayuda con VoxelScan. Contacta soporte, preguntas frecuentes y solución de problemas.",
      backToHome: "← Volver al inicio",
      title: "Soporte",
      description:
        "¿Necesitas ayuda con VoxelScan? Estamos aquí para ti. Consulta la sección de preguntas frecuentes a continuación o contáctanos directamente.",
      emailTitle: "Soporte por email",
      emailResponse: "Respuesta en 24 horas",
      faqTitle: "Preguntas frecuentes",
      faqSubtitle: "Respuestas a preguntas comunes",
      faqInstant: "Respuestas instantáneas",
      githubTitle: "Issues de GitHub",
      githubLink: "Reportar un error",
      githubSubtitle: "Para problemas técnicos",
      faqHeading: "Preguntas frecuentes",
      faqs: [
        {
          q: "¿Qué dispositivos son compatibles con VoxelScan?",
          a: "VoxelScan requiere un sensor LiDAR. Dispositivos compatibles: iPhone 12 Pro, 12 Pro Max, 13 Pro, 13 Pro Max, 14 Pro, 14 Pro Max, 15 Pro, 15 Pro Max, 16 Pro, 16 Pro Max, y iPad Pro 2020 o posterior. Se requiere iOS 16.0 o posterior.",
        },
        {
          q: "¿Por qué mi escaneo está incompleto o tiene huecos?",
          a: "Los huecos suelen aparecer cuando las superficies no se capturaron desde todos los ángulos. Intenta escanear más despacio, acércate a las superficies reflectantes u oscuras, y asegúrate de tener buena iluminación. Evita escanear espejos, vidrio o metales muy pulidos, ya que el LiDAR puede tener dificultades con estos materiales.",
        },
        {
          q: "¿Cómo exporto a STL para impresión 3D?",
          a: "Después de completar un escaneo, abre el escaneo en el visor, toca el icono de Compartir en la esquina superior derecha, selecciona Exportar, elige el formato STL y luego toca Exportar. Puedes compartir el archivo directamente a tu computadora vía AirDrop, Archivos o email.",
        },
        {
          q: "¿Qué es el formato USDZ y cómo lo uso?",
          a: "USDZ es el formato de realidad aumentada de Apple. Exporta un escaneo como USDZ y compártelo vía Mensajes, Mail o AirDrop. El destinatario puede abrirlo en cualquier dispositivo Apple para ver el modelo 3D en AR usando AR Quick Look — sin necesidad de aplicación.",
        },
        {
          q: "Mi escaneo está tardando mucho, ¿qué puedo hacer?",
          a: "El tiempo de escaneo depende de la complejidad y el tamaño del objeto. Para escaneos más rápidos: usa el modo Objeto para elementos pequeños, mantén un ritmo constante (ni muy rápido, ni muy lento) y asegúrate de tener iluminación adecuada. La mayoría de los escaneos de objetos se completan en 1-3 minutos.",
        },
        {
          q: "¿Puedo editar o limpiar mis escaneos?",
          a: "VoxelScan se centra en capturar escaneos de alta calidad. Para edición de mallas, importa tu exportación OBJ o PLY a Blender (gratis), Meshmixer (gratis) o ZBrush. Para la limpieza para impresión 3D, MeshLab y Meshmixer funcionan bien.",
        },
        {
          q: "¿Mis datos de escaneo se suben a algún servidor?",
          a: "No. Todo el procesamiento de escaneo ocurre completamente en tu dispositivo. Nunca subimos datos LiDAR, fotogramas de cámara ni modelos 3D a ningún servidor. Tus escaneos se almacenan localmente y están totalmente bajo tu control.",
        },
        {
          q: "La app se cierra durante el escaneo, ¿qué debo hacer?",
          a: "Intenta: (1) Reiniciar tu iPhone, (2) Asegurarte de que iOS esté actualizado, (3) Cerrar otras apps para liberar RAM antes de escanear, (4) Para escaneos complejos, asegúrate de que tu dispositivo tenga al menos 500 MB de almacenamiento libre. Si los cierres persisten, contáctanos con el modelo de tu dispositivo y la versión de iOS.",
        },
      ],
      stillNeedHelp: "¿Aún no encuentras lo que necesitas?",
      contactBtn: "Contactar soporte",
    },
  },
};

export type Translations = typeof translations.en;
