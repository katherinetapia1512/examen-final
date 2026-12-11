/* Catálogo base de recetas. Las recetas que publica la gente en
   "Crear receta" se guardan aparte (localStorage) y se mezclan al buscar. */
window.RECETAS = [
  {
    id: "lomo-saltado", nombre: "Lomo saltado", categoria: "Platillos", region: "Costa",
    tiempo: "35 minutos", porciones: 4, imagen: "images/recetas/lomo-saltado.jpg",
    descripcion: "Salteado de lomo de res con cebolla, tomate y ají amarillo, servido con papas fritas y arroz blanco.",
    ingredientes: ["500 g de lomo fino de res cortado en tiras", "2 cebollas rojas cortadas en pluma gruesa", "2 tomates en gajos", "1 ají amarillo sin venas, en tiras", "2 dientes de ajo picados", "3 cucharadas de sillao (salsa de soja)", "1 cucharada de vinagre tinto", "500 g de papas amarillas", "Aceite, sal y pimienta", "Arroz blanco y cilantro picado para servir"],
    pasos: ["Corta las papas en bastones y fríelas hasta que doren. Reserva.", "Sazona la carne con sal y pimienta. Calienta una sartén o wok a fuego muy fuerte con aceite.", "Saltea la carne por tandas durante un minuto, hasta dorar. Reserva.", "En la misma sartén saltea el ajo, la cebolla y el ají amarillo un minuto. La cebolla debe quedar crocante.", "Devuelve la carne, añade el vinagre y el sillao, y por último el tomate. Salta 30 segundos.", "Mezcla con las papas fritas, añade cilantro y sirve de inmediato con arroz."]
  },
  {
    id: "ceviche", nombre: "Ceviche clásico", categoria: "Platillos", region: "Costa",
    tiempo: "25 minutos", porciones: 4, imagen: "images/recetas/ceviche.jpg",
    descripcion: "Pescado fresco curado en limón con cebolla, ají limo y cilantro, acompañado de camote y choclo.",
    ingredientes: ["600 g de pescado blanco muy fresco (corvina o lenguado)", "10 limones, solo el jugo", "1 cebolla roja en pluma fina", "1 ají limo picado, sin pepas", "2 cucharadas de cilantro picado", "1 diente de ajo molido", "Sal al gusto", "1 camote cocido en rodajas", "1 choclo cocido, en trozos", "Hojas de lechuga"],
    pasos: ["Lava la cebolla en agua fría, escúrrela y reserva.", "Corta el pescado en cubos de 2 cm y sazónalo con sal.", "Exprime los limones y cuela el jugo.", "Mezcla el pescado con el ají limo, el ajo, el cilantro y el jugo de limón. Deja curar 2 a 3 minutos.", "Agrega la cebolla y corrige la sal.", "Sirve de inmediato con el camote, el choclo, la lechuga y un poco de leche de tigre."]
  },
  {
    id: "aji-de-gallina", nombre: "Ají de gallina", categoria: "Platillos", region: "Costa",
    tiempo: "70 minutos", porciones: 6, imagen: "images/recetas/aji-de-gallina.jpg",
    descripcion: "Pollo deshilachado en una crema de ají amarillo, pan y nueces, servido con papas y arroz.",
    ingredientes: ["1 kg de pechuga de pollo", "6 ajíes amarillos sin venas", "4 rebanadas de pan de molde remojadas en leche", "1 taza de leche evaporada", "1 cebolla picada fina", "2 dientes de ajo", "50 g de nueces", "50 g de queso parmesano rallado", "6 papas amarillas cocidas", "Huevos duros y aceitunas negras", "Arroz blanco"],
    pasos: ["Hierve el pollo con sal durante 25 minutos. Deshilácha y guarda el caldo.", "Licúa los ajíes con un poco de caldo.", "Sofríe la cebolla y el ajo, añade el ají licuado y cocina 5 minutos.", "Licúa el pan remojado con la leche y las nueces, y agrégalo a la sartén. Cocina 10 minutos removiendo, sumando caldo si espesa demasiado.", "Incorpora el pollo y el parmesano y corrige la sal.", "Sirve sobre las papas con huevo duro, aceituna y arroz."]
  },
  {
    id: "papa-a-la-huancaina", nombre: "Papa a la huancaína", categoria: "Platillos", region: "Sierra",
    tiempo: "30 minutos", porciones: 4, imagen: "images/recetas/papa-a-la-huancaina.jpg",
    descripcion: "Papas cocidas bañadas en una crema fría de ají amarillo y queso fresco.",
    ingredientes: ["6 papas amarillas o blancas", "4 ajíes amarillos sin venas", "200 g de queso fresco", "4 galletas de soda", "1/2 taza de leche evaporada", "1/4 taza de aceite", "2 dientes de ajo", "Sal al gusto", "Huevos duros, aceitunas y lechuga para servir"],
    pasos: ["Cocina las papas hasta que estén suaves, pélalas y deja enfriar.", "Sofríe el ajo y los ajíes en un poco de aceite durante 3 minutos.", "Licúa los ajíes con el queso, las galletas, la leche y el aceite hasta lograr una crema lisa y espesa.", "Corrige la sal.", "Acomoda las papas sobre hojas de lechuga, cúbrelas con la crema y decora con huevo y aceitunas."]
  },
  {
    id: "causa-limena", nombre: "Causa limeña", categoria: "Platillos", region: "Costa",
    tiempo: "50 minutos", porciones: 6, imagen: "images/recetas/causa-limena.jpg",
    descripcion: "Capas de puré de papa amarilla con limón y ají, rellenas de pollo y palta.",
    ingredientes: ["1 kg de papa amarilla cocida", "4 cucharadas de ají amarillo molido", "Jugo de 3 limones", "4 cucharadas de aceite", "2 pechugas de pollo cocidas y deshilachadas", "3 cucharadas de mayonesa", "2 paltas maduras", "Sal al gusto", "Aceitunas y huevo duro para decorar"],
    pasos: ["Pasa las papas calientes por un prensapapas y amasa con el ají, el limón, el aceite y la sal hasta tener una masa suave. Deja enfriar.", "Mezcla el pollo con la mayonesa y una pizca de sal.", "Machaca la palta con unas gotas de limón.", "En un molde extiende una capa de masa, cubre con palta, añade otra capa de masa, el pollo y termina con masa.", "Refrigera 30 minutos, desmolda, decora y sirve fría."]
  },
  {
    id: "rocoto-relleno", nombre: "Rocoto relleno", categoria: "Platillos", region: "Sierra",
    tiempo: "90 minutos", porciones: 4, imagen: "images/recetas/rocoto-relleno.jpg",
    descripcion: "Rocoto arequipeño relleno de carne sazonada, cubierto con queso y horneado.",
    ingredientes: ["4 rocotos grandes", "400 g de carne molida de res", "2 cebollas rojas picadas finas", "2 dientes de ajo", "1 cucharada de ají panca molido", "1/4 taza de maní tostado picado", "1/4 taza de pasas", "8 aceitunas picadas", "2 huevos duros picados", "200 g de queso fresco en láminas", "1 taza de leche evaporada y 2 huevos", "Sal, pimienta y comino"],
    pasos: ["Corta la tapa de los rocotos y retira semillas y venas. Hiérvelos tres veces, cambiando el agua, 2 a 3 minutos cada vez, para bajar el picante.", "Sofríe la cebolla, el ajo, el ají panca y el comino. Añade la carne y cocina 10 minutos.", "Incorpora el maní, las pasas, las aceitunas y el huevo duro. Corrige la sal.", "Rellena los rocotos y cúbrelos con el queso.", "Bate la leche con los huevos y viértela alrededor, en la fuente.", "Hornea a 180 °C por 30 minutos, hasta dorar."]
  },
  {
    id: "juane", nombre: "Juane", categoria: "Platillos", region: "Selva",
    tiempo: "2 horas", porciones: 6, imagen: "images/recetas/juane.jpg",
    descripcion: "Arroz con pollo envuelto en hojas de bijao y cocido en agua, típico de la fiesta de San Juan.",
    ingredientes: ["500 g de arroz", "1 pollo cortado en 6 presas", "1 cucharadita de palillo (cúrcuma)", "4 huevos duros", "12 aceitunas negras", "2 cebollas picadas", "4 dientes de ajo", "1 cucharadita de comino", "2 huevos crudos", "12 hojas de bijao o de plátano", "Hilo de cocina y sal"],
    pasos: ["Hierve el pollo con sal. Reserva las presas y el caldo.", "Cocina el arroz con el caldo, el palillo y el comino. Deja enfriar y mezcla con los 2 huevos crudos.", "Sofríe la cebolla y el ajo.", "Sobre cada hoja coloca una porción de arroz, una presa de pollo, medio huevo duro y una aceituna.", "Cierra la hoja formando un paquete y amárralo.", "Hierve los juanes cubiertos de agua durante 1 hora y sírvelos calientes en su hoja."]
  },
  {
    id: "tacacho-con-cecina", nombre: "Tacacho con cecina", categoria: "Platillos", region: "Selva",
    tiempo: "40 minutos", porciones: 4, imagen: "images/recetas/tacacho-con-cecina.jpg",
    descripcion: "Bolas de plátano verde asado y machacado con manteca, acompañadas de cecina frita.",
    ingredientes: ["4 plátanos verdes", "4 cucharadas de manteca de cerdo", "200 g de chicharrón de cerdo picado", "400 g de cecina (cerdo salado y ahumado)", "2 plátanos maduros", "Aceite y sal"],
    pasos: ["Asa o fríe los plátanos verdes pelados hasta que estén blandos, unos 20 minutos.", "Machácalos con la manteca y el chicharrón hasta formar una masa.", "Forma bolas y dóralas en una sartén, 2 minutos por lado.", "Fríe la cecina vuelta y vuelta.", "Fríe el plátano maduro en rodajas y sirve todo junto."]
  },
  {
    id: "suspiro-a-la-limena", nombre: "Suspiro a la limeña", categoria: "Postres", region: "Costa",
    tiempo: "60 minutos", porciones: 6, imagen: "images/recetas/suspiro-a-la-limena.jpg",
    descripcion: "Manjar blanco suave coronado con un merengue al oporto y canela.",
    ingredientes: ["1 lata de leche condensada", "1 lata de leche evaporada", "6 yemas de huevo", "1 cucharadita de esencia de vainilla", "3 claras de huevo", "1 taza de azúcar", "1/3 taza de oporto", "Canela en polvo"],
    pasos: ["Hierve la leche condensada y la evaporada a fuego bajo, removiendo, hasta que espesen (unos 20 minutos).", "Retira del fuego, añade las yemas una a una batiendo y suma la vainilla. Devuelve a fuego bajo 5 minutos más. Enfría y reparte en copas.", "Para el merengue, hierve el azúcar con el oporto hasta punto de hebra.", "Bate las claras a punto de nieve y vierte el jarabe en hilo sin dejar de batir, hasta que el merengue quede brillante.", "Cubre el manjar con merengue y espolvorea canela."]
  },
  {
    id: "picarones", nombre: "Picarones", categoria: "Postres", region: "Costa",
    tiempo: "90 minutos", porciones: 6, imagen: "images/recetas/picarones.jpg",
    descripcion: "Anillos fritos de zapallo y camote, bañados con miel de chancaca.",
    ingredientes: ["1 camote mediano", "300 g de zapallo", "500 g de harina", "1 cucharada de levadura seca", "1 cucharadita de anís en grano", "1 cucharada de azúcar", "Aceite para freír", "2 tapas de chancaca", "1 rama de canela, clavo y cáscara de naranja", "1 taza de agua"],
    pasos: ["Cocina el camote y el zapallo con el anís. Muele en puré y reserva el agua de cocción.", "Disuelve la levadura en agua tibia con el azúcar.", "Mezcla el puré, la harina y la levadura, agregando agua de cocción tibia hasta tener una masa suave y pegajosa. Deja reposar 1 hora, tapada.", "Para la miel, hierve la chancaca con la canela, el clavo, la naranja y el agua hasta que espese.", "Con la mano mojada forma anillos y fríelos en aceite caliente hasta dorar por ambos lados.", "Sirve calientes con la miel."]
  },
  {
    id: "mazamorra-morada", nombre: "Mazamorra morada", categoria: "Postres", region: "Costa",
    tiempo: "75 minutos", porciones: 8, imagen: "images/recetas/mazamorra-morada.jpg",
    descripcion: "Postre espeso de maíz morado con frutas secas, piña y canela.",
    ingredientes: ["500 g de maíz morado", "1 piña (cáscara y corazón para hervir, pulpa en cubos)", "1 rama de canela", "6 clavos de olor", "1 taza de azúcar", "1 taza de orejones y ciruelas pasas", "2 manzanas en cubos", "1/2 taza de fécula de camote o chuño", "Jugo de 2 limones", "Canela en polvo"],
    pasos: ["Hierve el maíz morado con la cáscara y el corazón de la piña, la canela y los clavos en 3 litros de agua durante 45 minutos. Cuela.", "Devuelve el líquido a la olla con las frutas secas y el azúcar. Cocina 15 minutos.", "Disuelve la fécula en agua fría y vierte removiendo hasta que espese.", "Añade la piña y la manzana en cubos y cocina 5 minutos más. Apaga y agrega el limón.", "Sirve tibia o fría, con canela en polvo."]
  },
  {
    id: "chicha-morada", nombre: "Chicha morada", categoria: "Bebidas", region: "Sierra",
    tiempo: "60 minutos", porciones: 8, imagen: "images/recetas/chicha-morada.jpg",
    descripcion: "Bebida refrescante de maíz morado, piña, canela y clavo.",
    ingredientes: ["500 g de maíz morado", "Cáscara y corazón de 1 piña", "2 ramas de canela", "6 clavos de olor", "2 manzanas", "1 taza de azúcar", "Jugo de 4 limones", "3 litros de agua", "Hielo"],
    pasos: ["Lava el maíz y hiérvelo con la piña, las manzanas, la canela y los clavos durante 45 minutos.", "Cuela y deja enfriar.", "Endulza con el azúcar y agrega el limón.", "Sirve bien fría, con hielo y trocitos de piña."]
  },
  {
    id: "pisco-sour", nombre: "Pisco sour", categoria: "Bebidas", region: "Costa",
    tiempo: "10 minutos", porciones: 2, imagen: "images/recetas/pisco-sour.jpg",
    descripcion: "Cóctel peruano de pisco, limón, almíbar y clara de huevo. Solo para personas adultas.",
    ingredientes: ["90 ml de pisco quebranta o acholado", "30 ml de jugo de limón", "30 ml de almíbar", "1 clara de huevo", "Hielo", "3 gotas de amargo de angostura"],
    pasos: ["Coloca el pisco, el limón, el almíbar, la clara y el hielo en una coctelera.", "Agita con fuerza durante 15 a 20 segundos.", "Sirve en copa, sin el hielo, y deja caer 3 gotas de amargo sobre la espuma."]
  }
];

window.REGIONES = {
  Costa: {
    titulo: "Costa", lema: "Frente al Pacífico",
    texto: "Cocina de mar y de ciudad. Pescados frescos, limón y ají se mezclan con la herencia criolla, china y japonesa.",
    ingredientes: ["Pescado", "Limón", "Ají limo", "Camote"]
  },
  Sierra: {
    titulo: "Sierra", lema: "Cordillera de los Andes",
    texto: "Cocina de altura. Papas, maíz y ajíes como el rocoto, trabajados a fuego lento y con técnicas de siglos.",
    ingredientes: ["Papa", "Rocoto", "Maíz morado", "Queso fresco"]
  },
  Selva: {
    titulo: "Selva", lema: "Bosque amazónico",
    texto: "Ingredientes del bosque: yuca, plátano, pescados de río y hojas de bijao que envuelven y perfuman los platos.",
    ingredientes: ["Plátano", "Yuca", "Bijao", "Pescado de río"]
  }
};
