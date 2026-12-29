import type { ExportFormatId, Lang } from "./i18n";

interface Project {
  label: string;
  goal: string;
  steps: [string, string, string];
  check: string;
  format: ExportFormatId | "guide";
}

interface FieldGuide {
  heading: string;
  intro: string;
  stages: [string, string, string];
  projects: Project[];
  verify: string;
  next: string;
  first: string;
  version: string;
  problems: string;
  prompt: string;
  fixes: { symptom: string; try: string; check: string }[];
  practice: string;
  checklist: string[];
  clear: string;
  done: string;
}

export const fieldGuide: Record<Lang, FieldGuide> = {
  es: {
    heading: "¿Qué quieres hacer con tu escaneo?",
    intro: "Elige un proyecto para ver cómo preparar la escena, qué recorrer y qué revisar antes de guardar.",
    stages: ["Prepara", "Captura", "Revisa"],
    projects: [
      {
        label: "Un objeto",
        goal: "Conserva todos los ángulos de una pieza",
        steps: [
          "Prueba con una maceta mate. Deja espacio a su alrededor y usa luz suave de una ventana. Retira los objetos que toquen su contorno.",
          "Elige Objeto y mantén la pieza quieta. Da una vuelta a media altura y otra desde arriba para captar el borde interior. Mantén parte de la vista anterior en cada paso.",
          "Gira el modelo en la galería. Acércate al borde y mira por detrás. Si falta un lado, repite la vuelta más despacio por esa zona.",
        ],
        check: "¿Buscas textura? En equipos compatibles, la captura guiada por fotos de la versión 1.0.6 te indica qué ángulos faltan. Mantén la app abierta mientras reconstruye.",
        format: "obj",
      },
      {
        label: "Una habitación",
        goal: "Comprueba si cabe un mueble",
        steps: [
          "Despeja la pared elegida y deja visibles las esquinas, el piso y el marco de la puerta. Mide también el mueble.",
          "En Habitación, empieza por una esquina y recorre las paredes en orden. Incluye la unión con el suelo y vuelve al punto de partida. En 1.0.6, sigue las indicaciones de RoomPlan si aparece.",
          "Busca el tramo libre entre el marco y la esquina. En RoomPlan, abre Todas las medidas y contrasta los elementos detectados con lo que ves.",
        ],
        check: "Traza la huella del mueble en el piso con papel. Abre puertas y cajones y confirma el paso libre con una cinta métrica antes de comprar.",
        format: "guide",
      },
      {
        label: "Impresión 3D",
        goal: "Prepara una pieza para el laminador",
        steps: [
          "Mide una distancia fácil de reconocer, como el ancho de la base. Anótala junto al nombre de la pieza y elige un soporte que contraste.",
          "Usa el escaneo LiDAR de Objeto. Rodea la base desde una altura baja, sube hasta el borde superior y mantén visibles las zonas de unión.",
          "Revisa los huecos en la vista alámbrica. Desde 1.0.6, si aparece Objeto, selecciónalo para dejar fuera la mesa. Exporta en STL con calidad alta.",
        ],
        check: "Compara tu medida con la del laminador. Una base de 8 cm debe marcar unos 80 mm. Revisa que la malla esté cerrada y mira la primera capa antes de imprimir.",
        format: "stl",
      },
      {
        label: "Diseño CAD",
        goal: "Dibuja un soporte a partir de una referencia",
        steps: [
          "Anota qué tiene que encajar. Mide con un calibrador el diámetro de los orificios y la distancia entre centros.",
          "Centra la pieza en modo Objeto, dejando visible su contorno. Incluye las caras laterales para distinguir la profundidad real de una sombra.",
          "Consulta ancho, alto y fondo en el asistente CAD. Exporta el perfil CAD JSON desde el escaneo completo para conservar estas referencias junto al diseño.",
        ],
        check: "El JSON contiene datos de referencia. Para trazar sobre la forma en tu editor, importa además un OBJ y comprueba las cotas críticas con tus medidas físicas.",
        format: "cad",
      },
      {
        label: "Realidad aumentada",
        goal: "Muestra cómo se vería una pieza en casa",
        steps: [
          "Elige un espacio sin datos personales a la vista. Prepara una superficie despejada y deja que la luz llegue de varios lados.",
          "Recorre el objeto a dos alturas. Si usas la malla LiDAR, activa la captura de textura para conservar el color y evita proyectar tu sombra sobre la pieza.",
          "Abre la vista en realidad aumentada y apunta al suelo o a la mesa. Revisa el apoyo desde otro ángulo y comparte el USDZ con un dispositivo compatible.",
        ],
        check: "El USDZ incluye la escena completa en el escaneo rápido. Antes de enviarlo, vuelve a abrir el archivo y comprueba qué partes del entorno aparecen.",
        format: "usdz",
      },
    ],
    verify: "Un último detalle", next: "Cómo exportar", first: "Ver los pasos de captura",
    version: "La captura por fotos, RoomPlan y la exportación del objeto aislado llegan en la versión 1.0.6. Las opciones visibles dependen del dispositivo y del tipo de escaneo.",
    problems: "Cómo mejorar un escaneo",
    prompt: "Elige lo que ves en el modelo. Prueba un cambio y comprueba el resultado antes de repetir todo el recorrido.",
    fixes: [
      { symptom: "Quedan huecos en el borde", try: "Inclina el teléfono para mirar el borde desde arriba y desde abajo. Mantén en el encuadre una zona que la app ya haya visto. La cámara necesita una línea de visión directa.", check: "En la vista alámbrica, gira el modelo de perfil. Un asa debe conservar el hueco central y tener material continuo alrededor." },
      { symptom: "Veo dos contornos de la misma pieza", try: "Detente y vuelve despacio a la última cara reconocible. Mantén fijo el objeto y deja a la vista alguna referencia del fondo. Si la doble silueta sigue ahí, empieza una captura nueva.", check: "Mira una arista recta de lado. Si aparecen dos perfiles, el seguimiento aún está desalineado." },
      { symptom: "La mesa sale junto con el objeto", try: "Separa la pieza de paredes y objetos vecinos. Deja una franja de mesa visible alrededor de toda la base. En 1.0.6, busca Objeto en una malla LiDAR rápida y compara con Escaneo completo.", check: "Si la separación funciona, elige Objeto para OBJ, STL o PLY. Si falta parte de la base, conserva el escaneo completo." },
      { symptom: "El vidrio o el metal se deforman", try: "Cambia la luz directa por luz difusa y prueba desde un ángulo oblicuo. Incluye superficies mates cercanas para mantener el seguimiento. El vidrio transparente y los espejos pueden seguir sin registrarse.", check: "Compara el contorno con la pieza real. Si cambia de una pasada a otra, mide esa zona a mano." },
      { symptom: "Mi archivo se abre diminuto", try: "Comprueba una medida conocida y las unidades del programa de destino. STL no indica la unidad. Desde 1.0.6, la app escribe milímetros. Los archivos STL anteriores se generaban en metros.", check: "Si 10 cm aparecen como 0.1 mm en un STL antiguo, importa en metros o aplica un factor de 1000 una sola vez. Verifica que ahora mida 100 mm." },
      { symptom: "El modelo pesa demasiado para compartirlo", try: "Conserva el original en la galería. Prueba una exportación de calidad media y abre esa copia en el dispositivo donde se va a ver.", check: "Amplía la parte más fina. Si pierde forma, vuelve a exportar con más calidad. Para mostrar un giro sin entregar el modelo, comparte un video 360°." },
    ],
    practice: "Antes de empezar",
    checklist: ["Tengo luz uniforme y el objeto está quieto.", "Puedo rodearlo sin moverlo ni taparlo con mi sombra.", "Tengo una medida real para comparar al final.", "El encuadre está libre de documentos y rostros."],
    clear: "Reiniciar lista", done: "Todo listo para escanear",
  },
  en: {
    heading: "What are you scanning for?",
    intro: "Pick a project to see how to set up, where to move and what to check before saving.",
    stages: ["Set up", "Capture", "Review"],
    projects: [
      {
        label: "An object", goal: "Keep a record from every angle",
        steps: [
          "Start with a matte planter. Leave space around it and use soft window light. Remove anything touching its outline.",
          "Choose Object and keep the planter still. Walk around it once at mid-height, then from above to capture the inner rim. Keep part of the previous view in each frame.",
          "Rotate the model in Gallery. Zoom in on the rim and check behind it. If one side is missing, slow down as you pass it on your next attempt.",
        ],
        check: "Need texture? On supported devices, guided photo capture in 1.0.6 shows which angles you still need. Keep the app open during reconstruction.", format: "obj",
      },
      {
        label: "A room", goal: "Check whether a piece of furniture will fit",
        steps: [
          "Clear the wall, corners, floor and door frame. Measure the furniture too.",
          "In Room, start at a corner and follow each wall in turn. Include the floor line and return to your starting point. In 1.0.6, follow the RoomPlan prompts if available.",
          "Find the clear space between the door frame and the corner. In RoomPlan, open All Measurements and check the detected elements against the room.",
        ],
        check: "Mark the furniture footprint on the floor with paper. Open doors and drawers and confirm the available clearance with a tape measure before buying.", format: "guide",
      },
      {
        label: "3D printing", goal: "Prepare a part for the slicer",
        steps: [
          "Measure a recognizable length such as the base width. Write it down next to the part name and use a contrasting support.",
          "Use LiDAR in Object mode. Circle the base at a low angle, work up to the top edge and keep joints in view.",
          "Check openings in wireframe. From 1.0.6, if Object appears, select it to leave the table out. Export a high-quality STL.",
        ],
        check: "Compare your measurement with the slicer. An 8 cm base should be about 80 mm. Check the mesh is closed and inspect the first layer before printing.", format: "stl",
      },
      {
        label: "CAD design", goal: "Design a bracket from a reference",
        steps: [
          "Identify what needs to fit. Measure hole diameters and centre distances with calipers.",
          "Centre the part in Object mode with its outline visible. Include the sides to distinguish depth from shadows.",
          "Check width, height and depth in the CAD assistant. Export CAD JSON from the full scan to keep the references with your design.",
        ],
        check: "The JSON contains reference data. To trace the shape, import an OBJ as well and check critical dimensions against physical measurements.", format: "cad",
      },
      {
        label: "Augmented reality", goal: "Show how a piece would look at home",
        steps: [
          "Remove personal details from view. Clear the surface and light the object from several directions.",
          "Circle the object at two heights. For a LiDAR mesh, enable texture capture for colour and keep your shadow off the object.",
          "Open the AR preview and point at the floor or table. Check the base from another angle, then share the USDZ with a compatible device.",
        ],
        check: "Quick LiDAR scans use the full scene for USDZ. Reopen the file before sending it to see which parts of the surroundings are visible.", format: "usdz",
      },
    ],
    verify: "One last check", next: "How to export", first: "See the capture steps",
    version: "Guided photos, RoomPlan and isolated object export are introduced in 1.0.6. Available options depend on the device and scan type.",
    problems: "Get a cleaner scan",
    prompt: "Choose what you see in the model. Try one change and check it before repeating the whole scan.",
    fixes: [
      { symptom: "There are holes around the rim", try: "Tilt the phone to approach the rim from above and below. Keep a previously captured area in view. The camera needs a clear line of sight.", check: "Look at the wireframe from the side. A handle should have an opening with a continuous edge around it." },
      { symptom: "I see a double outline", try: "Pause and move slowly back to the last recognizable face. Keep the object still and leave a background feature in view. If the ghost remains, start another scan.", check: "Look along a straight edge. Two profiles mean tracking is still misaligned." },
      { symptom: "My scan includes the table", try: "Move the object away from walls and other items. Leave a clear ring of table around the base. In 1.0.6, compare Object with Full Scan in a quick LiDAR mesh.", check: "If the isolation works, choose Object for OBJ, STL or PLY. If part of the base is missing, keep the full scan." },
      { symptom: "Glass or metal looks distorted", try: "Use diffuse light and try an oblique angle. Keep nearby matte surfaces in view to help tracking. Clear glass and mirrors may remain undetected.", check: "Compare the outline with the real piece. If it changes with every pass, measure that area by hand." },
      { symptom: "My file opens at a tiny scale", try: "Check a known length and the target program’s units. STL has no unit field. From 1.0.6 the app writes millimetres. Earlier STLs used metres.", check: "If 10 cm appears as 0.1 mm in an older STL, import in metres or scale by 1000 once. Verify that it now reads 100 mm." },
      { symptom: "The file is too large to share", try: "Keep the original in Gallery. Export at medium quality and open that copy on the intended device.", check: "Zoom in on the thinnest part. Increase export quality if the shape is lost. For a rotating preview, you can share a 360° video." },
    ],
    practice: "Before you scan",
    checklist: ["The lighting is even and the object is still.", "I can walk around it without moving it or casting a shadow.", "I have a real measurement for reference.", "There are no documents or faces in view."],
    clear: "Reset list", done: "Ready to scan",
  },
  fr: {
    heading: "Que voulez-vous faire de votre scan ?",
    intro: "Choisissez un projet pour préparer la scène, planifier votre parcours et vérifier le résultat.",
    stages: ["Préparer", "Capturer", "Vérifier"],
    projects: [
      {
        label: "Un objet", goal: "Conservez chaque angle d’un objet",
        steps: [
          "Essayez un pot de fleurs mat. Laissez de l’espace autour et utilisez la lumière douce d’une fenêtre. Dégagez le contour de l’objet.",
          "Choisissez Objet et gardez le pot immobile. Faites un tour à mi-hauteur puis un autre par le haut pour saisir le bord intérieur. Gardez une partie de la vue précédente dans le cadre.",
          "Faites pivoter le modèle dans la galerie. Zoomez sur le bord et vérifiez le dos. Si un côté manque, repassez plus lentement à cet endroit.",
        ],
        check: "Besoin de texture ? Sur les appareils compatibles, les photos guidées de la version 1.0.6 indiquent les angles manquants. Gardez l’app ouverte pendant la reconstruction.", format: "obj",
      },
      {
        label: "Une pièce", goal: "Vérifiez si un meuble passe",
        steps: [
          "Dégagez le mur et laissez visibles les angles, le sol et le cadre de porte. Mesurez aussi le meuble.",
          "En mode Pièce, partez d’un angle, suivez les murs un par un et revenez au point de départ. Incluez le bas des murs. En 1.0.6, suivez les indications de RoomPlan si elles apparaissent.",
          "Repérez l’espace libre entre la porte et le coin. Dans RoomPlan, ouvrez la liste des mesures et comparez les éléments détectés à la pièce.",
        ],
        check: "Posez du papier au sol pour délimiter le meuble. Ouvrez les portes et tiroirs et vérifiez le passage au mètre ruban avant l’achat.", format: "guide",
      },
      {
        label: "Impression 3D", goal: "Préparez la pièce pour le trancheur",
        steps: [
          "Mesurez une longueur facile à repérer, telle que la largeur de la base. Notez-la avec le nom de la pièce. Utilisez un support contrasté.",
          "Utilisez le LiDAR en mode Objet. Faites le tour de la base en contre-plongée puis remontez en gardant les raccords visibles.",
          "Inspectez les ouvertures en vue filaire. Dès la version 1.0.6, choisissez Objet si cette option apparaît pour exclure la table. Exportez un STL de qualité élevée.",
        ],
        check: "Comparez votre mesure à celle du trancheur. Une base de 8 cm doit mesurer environ 80 mm. Vérifiez que le maillage est fermé et examinez la première couche.", format: "stl",
      },
      {
        label: "Conception CAO", goal: "Dessinez un support à partir d’une référence",
        steps: [
          "Identifiez les surfaces à assembler. Mesurez les diamètres des trous et les entraxes au pied à coulisse.",
          "Centrez la pièce en mode Objet en laissant son contour visible. Incluez les côtés pour distinguer la profondeur d’une ombre.",
          "Consultez les dimensions dans l’assistant CAO. Exportez le profil CAD JSON depuis le scan complet pour garder les références avec le dessin.",
        ],
        check: "Le JSON contient des données de référence. Pour tracer les contours, importez également un OBJ et vérifiez les cotes critiques avec vos mesures physiques.", format: "cad",
      },
      {
        label: "Réalité augmentée", goal: "Visualisez une pièce chez vous",
        steps: [
          "Écartez les données personnelles du cadre. Dégagez la surface et éclairez l’objet de plusieurs côtés.",
          "Faites deux tours à des hauteurs différentes. Pour un maillage LiDAR, activez la texture afin de garder les couleurs et évitez de projeter votre ombre sur l’objet.",
          "Ouvrez l’aperçu en réalité augmentée et visez le sol ou la table. Vérifiez la base sous un autre angle puis partagez le fichier USDZ avec un appareil compatible.",
        ],
        check: "Le format USDZ inclut la scène entière en mode LiDAR rapide. Rouvrez le fichier avant l’envoi pour contrôler les éléments visibles.", format: "usdz",
      },
    ],
    verify: "Dernière vérification", next: "Exporter en", first: "Voir les étapes de capture",
    version: "Les photos guidées, RoomPlan et l’export de l’objet isolé arrivent dans la version 1.0.6. Les options dépendent de l’appareil et du type de scan.",
    problems: "Améliorez votre scan",
    prompt: "Choisissez le problème observé. Essayez un changement et contrôlez le résultat avant de refaire tout le parcours.",
    fixes: [
      { symptom: "Le bord présente des trous", try: "Inclinez le téléphone pour voir le bord par le haut et par le bas. Gardez une zone déjà capturée dans le cadre. La caméra doit voir la surface directement.", check: "Vérifiez le profil en vue filaire. Une anse doit avoir une ouverture entourée d’un bord continu." },
      { symptom: "Le contour est dédoublé", try: "Arrêtez-vous et revenez lentement à la dernière face reconnue. Gardez l’objet immobile et un repère du fond visible. Si le dédoublement persiste, recommencez.", check: "Regardez une arête de profil. Deux lignes indiquent un décalage du suivi." },
      { symptom: "La table apparaît avec l’objet", try: "Éloignez la pièce du mur et des objets voisins. Dégagez la table autour de la base. En 1.0.6, comparez Objet et Scan complet sur un maillage LiDAR rapide.", check: "Si la séparation fonctionne, choisissez Objet pour OBJ, STL ou PLY. Si la base est coupée, gardez le scan complet." },
      { symptom: "Le verre ou le métal est déformé", try: "Utilisez une lumière diffuse et un angle oblique. Incluez des surfaces mates pour aider le suivi. Les miroirs et le verre peuvent rester invisibles.", check: "Comparez le contour à l’original. S’il change à chaque passage, mesurez cette zone à la main." },
      { symptom: "Le fichier est minuscule", try: "Vérifiez une longueur connue et les unités du logiciel. Le STL ne précise pas l’unité. Dès la version 1.0.6 l’app écrit en millimètres. Les anciens STL utilisaient les mètres.", check: "Si 10 cm apparaissent comme 0,1 mm dans un ancien STL, importez en mètres ou multipliez l’échelle par 1 000 une seule fois. Vérifiez que vous obtenez 100 mm." },
      { symptom: "Le modèle est trop lourd", try: "Gardez l’original dans la galerie. Exportez en qualité moyenne et ouvrez la copie sur l’appareil de destination.", check: "Zoomez sur la partie la plus fine. Si elle perd sa forme, augmentez la qualité. Pour présenter une rotation, partagez une vidéo à 360°." },
    ],
    practice: "Avant de commencer",
    checklist: ["La lumière est uniforme et l’objet immobile.", "Je peux en faire le tour sans le déplacer ni lui faire de l’ombre.", "J’ai pris une mesure de référence.", "Aucun document ni visage n’est visible dans le cadre."],
    clear: "Réinitialiser", done: "Prêt à numériser",
  },
};
