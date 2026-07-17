/*
  Catálogo del menú de Marganzo Restaurante.
  Datos basados en la carta oficial del restaurante.

  Cómo editar:
  - Para cambiar la descripción o el nombre, edita el objeto directamente.
  - Para asignar/cambiar una foto, edita `image` con la ruta dentro de /public/images/.
  - Si un platillo no tiene foto, deja `image: null` y se mostrará un placeholder
    elegante con el nombre en tipografía serif sobre fondo decorativo.
  - `destacado: true` lo muestra en la home (sección "Especialidades") y le pone badge.

  NOTA: muchos platillos comparten foto con un platillo "primo" visualmente similar
  (ej: todos los Filetes usan la foto de "Filete al Mojo de Ajo"). Cuando se tengan
  más fotos reales, sustituir las rutas con la imagen específica de cada platillo.
*/

export type CategoriaId =
  | "entradas"
  | "sopas"
  | "campechanas"
  | "mariscos"
  | "pescados"
  | "carnes"
  | "otras"
  | "desayunos"
  | "postres";

export interface Platillo {
  nombre: string;
  descripcion: string;
  categoria: CategoriaId;
  image: string | null; // ruta a la foto en /public/images/, o null para placeholder
  destacado?: boolean;  // marca como especialidad, aparece en home y muestra badge
}

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  descripcion: string;
}

// Orden y nombres de las categorías en los filtros
export const categorias: Categoria[] = [
  { id: "entradas",    nombre: "Entradas",                   descripcion: "Para empezar bien" },
  { id: "sopas",       nombre: "Sopas y Cremas",             descripcion: "Caldos campechanos" },
  { id: "campechanas", nombre: "Especialidades Campechanas", descripcion: "El alma de la casa" },
  { id: "mariscos",    nombre: "Mariscos",                   descripcion: "Frescos del Golfo" },
  { id: "pescados",    nombre: "Pescados",                   descripcion: "Filetes y a la parrilla" },
  { id: "carnes",      nombre: "Carnes y Aves",              descripcion: "Del campo y del corral" },
  { id: "otras",       nombre: "Otras Delicias",             descripcion: "Pastas y especiales" },
  { id: "desayunos",   nombre: "Desayunos",                  descripcion: "Para empezar el día" },
  { id: "postres",     nombre: "Postres",                    descripcion: "Para cerrar con dulzura" },
];

export const platillos: Platillo[] = [
  // ============== ENTRADAS ==============
  {
    nombre: "Cóctel de Camarón",
    descripcion: "Camarón fresco con salsa de la casa, aguacate, pepino y cebolla morada.",
    categoria: "entradas",
    image: "/images/coctel-de-camarones.jpg",
    destacado: true,
  },
  {
    nombre: "Aguachile de Camarón estilo Marganzo",
    descripcion: "Camarón crudo curado en chile verde, limón, pepino y cebolla morada — receta de la casa.",
    categoria: "entradas",
    image: "/images/coctel-de-camarones.jpg", // foto compartida (camarón crudo similar)
    destacado: true,
  },
  {
    nombre: "Ceviche Negro",
    descripcion: "Ceviche de pescado y mariscos macerado en chiltomate negro y limón.",
    categoria: "entradas",
    image: "/images/pulpo-maya-en-recado-negro-con-tostada-crujiente.jpg",
  },
  {
    nombre: "Tostada de Pulpo Maya en Recado Negro",
    descripcion: "Tostada crujiente con pulpo guisado en el tradicional recado negro yucateco.",
    categoria: "entradas",
    image: "/images/pulpo-maya-en-recado-negro-con-tostada-crujiente.jpg",
  },
  {
    nombre: "Tostada de Mantarraya estilo Marganzo",
    descripcion: "Mantarraya con salsa de habanero tatemado, aguacate y cebolla curtida.",
    categoria: "entradas",
    image: "/images/chile-ancho-relleno-de-picadillo-de-cazon.jpg",
  },
  {
    nombre: "Quesadillas de Jaiba",
    descripcion: "Tortillas doradas rellenas de jaiba guisada con jitomate, cebolla y especias.",
    categoria: "entradas",
    image: "/images/quesadillas-jaiba.jpg",
  },
  {
    nombre: "Empanadas de Chaya y Queso Bola",
    descripcion: "Empanadas de masa de maíz con chaya fresca y queso edam fundido.",
    categoria: "entradas",
    image: "/images/empanadas-de-chaya-con-queso-de-bola.jpg",
  },
  {
    nombre: "Xcatic Relleno de Cazón",
    descripcion: "Chile xcatic relleno de cazón guisado a la campechana, bañado en salsa blanca.",
    categoria: "entradas",
    image: "/images/xcatic-relleno-de-cazon-a-la-campechana.jpg",
  },
  {
    nombre: "Chile Ancho Relleno de Picadillo de Cazón",
    descripcion: "Chile ancho relleno del tradicional picadillo de cazón campechano.",
    categoria: "entradas",
    image: "/images/chile-ancho-relleno-de-picadillo-de-cazon.jpg",
  },
  {
    nombre: "Carpaccio de Pulpo",
    descripcion: "Finas láminas de pulpo con aceite de oliva, limón, alcaparras y especias.",
    categoria: "entradas",
    image: "/images/pulpo-con-castacan.jpg",
  },
  {
    nombre: "Ensalada de Hortalizas Campechana",
    descripcion: "Mezcla fresca de hortalizas de la región con aderezo de la casa.",
    categoria: "entradas",
    image: "/images/ensalada-de-hortalizas.jpg",
  },

  // ============== SOPAS Y CREMAS ==============
  {
    nombre: "Sopa de Lima y Pollo",
    descripcion: "Caldo aromático de pollo con lima yucateca, tortilla crujiente y especias regionales.",
    categoria: "sopas",
    image: "/images/pollo-pibil.jpg",
  },
  {
    nombre: "Sopa Marinera",
    descripcion: "Sopa con mariscos frescos del Golfo, sazonada con jitomate, chile y hierbas aromáticas.",
    categoria: "sopas",
    image: "/images/coctel-de-camarones.jpg",
  },
  {
    nombre: "Crema de Camarón",
    descripcion: "Crema espesa elaborada con caldo de camarón, jitomate y un toque de coñac.",
    categoria: "sopas",
    image: "/images/camarones-de-coco.jpg",
  },
  {
    nombre: "Crema de Chaya",
    descripcion: "Crema suave de la hoja regional de chaya — fresca, ligera y muy campechana.",
    categoria: "sopas",
    image: "/images/empanadas-de-chaya-con-queso-de-bola.jpg",
  },
  {
    nombre: "Sopa de Chaya con Verduras",
    descripcion: "Caldo de verduras de la región con hoja de chaya y un toque de limón.",
    categoria: "sopas",
    image: "/images/ensalada-de-hortalizas.jpg",
  },

  // ============== ESPECIALIDADES CAMPECHANAS ==============
  {
    nombre: "Pan de Cazón",
    descripcion: "Capas de tortilla de maíz, cazón guisado, frijol colado y salsa de tomate. El símbolo de Campeche.",
    categoria: "campechanas",
    image: "/images/pan-de-cazon.jpg",
    destacado: true,
  },
  {
    nombre: "Cochinita Pibil",
    descripcion: "Cerdo marinado en achiote y naranja agria, cocido en hoja de plátano al estilo tradicional.",
    categoria: "campechanas",
    image: "/images/cochinita-pibil.jpg",
    destacado: true,
  },
  {
    nombre: "Queso Relleno",
    descripcion: "Queso edam relleno de picadillo con K'ol blanco y chiltomate — joya de la cocina yucateca.",
    categoria: "campechanas",
    image: "/images/queso-relleno.jpg",
    destacado: true,
  },
  {
    nombre: "Poc Chuc",
    descripcion: "Lomo de cerdo asado marinado en naranja agria, con cebolla morada — todo el sabor de nuestra tierra.",
    categoria: "campechanas",
    image: "/images/poc-chuc-con-cebolla-morada-todo-el-sabor-de-nuestra-tierra.jpg",
  },
  {
    nombre: "Pollo Pibil",
    descripcion: "Pollo marinado en achiote, naranja agria y hierbas, envuelto en hoja de plátano.",
    categoria: "campechanas",
    image: "/images/pollo-pibil.jpg",
  },
  {
    nombre: "Panuchos",
    descripcion: "Tortillas infladas y rellenas de frijol, coronadas con cochinita pibil y cebolla morada.",
    categoria: "campechanas",
    image: "/images/panuchos.jpg",
  },
  {
    nombre: "Torta de Cochinita Pibil",
    descripcion: "Pan suave relleno de cochinita pibil con cebolla curtida y un toque de habanero.",
    categoria: "campechanas",
    image: "/images/torta-de-cochinita-pibil.jpg",
  },
  {
    nombre: "Tamal Colado",
    descripcion: "Tamal de masa cernida fina, relleno de cerdo y bañado en salsa de tomate tradicional.",
    categoria: "campechanas",
    image: "/images/tamal-colado.jpg",
  },
  {
    nombre: "Tamal Brazo de Reina (Dzotobichay)",
    descripcion: "Tamal de masa con chaya, pepita de calabaza y huevo cocido — receta ancestral maya.",
    categoria: "campechanas",
    image: "/images/tamal-brazo-de-reina-conocidos-como-dzotobichay.jpg",
  },
  {
    nombre: "Papadzules",
    descripcion: "Tortillas bañadas en salsa de pepita de calabaza, rellenas de huevo cocido y chiltomate.",
    categoria: "campechanas",
    image: "/images/enfrijoladas-de-pollo.jpg",
  },
  {
    nombre: "Papadzules de Jaiba",
    descripcion: "Nuestra versión de la casa: papadzules rellenos de jaiba fresca del Golfo.",
    categoria: "campechanas",
    image: "/images/quesadillas-jaiba.jpg",
  },
  {
    nombre: "Chilaquiles con Castacán",
    descripcion: "Chilaquiles bañados en salsa, coronados con castacán crujiente y crema.",
    categoria: "campechanas",
    image: "/images/chilaquiles-con-castacan.jpg",
  },
  {
    nombre: "Enfrijoladas de Pollo",
    descripcion: "Tortillas bañadas en salsa de frijol negro, rellenas de pollo deshebrado y queso.",
    categoria: "campechanas",
    image: "/images/enfrijoladas-de-pollo.jpg",
  },

  // ============== MARISCOS ==============
  {
    nombre: "Camarones al Coco",
    descripcion: "Camarones empanizados en coco rallado, acompañados con salsa agridulce de la casa.",
    categoria: "mariscos",
    image: "/images/camarones-de-coco.jpg",
    destacado: true,
  },
  {
    nombre: "Pulpo con Castacán",
    descripcion: "Pulpo tierno acompañado de castacán crujiente — combinación campechana única.",
    categoria: "mariscos",
    image: "/images/pulpo-con-castacan.jpg",
    destacado: true,
  },
  {
    nombre: "Almejas Frescas",
    descripcion: "Almejas frescas del Golfo, servidas al natural con limón y salsa de la casa.",
    categoria: "mariscos",
    image: "/images/almejas-frescas.jpg",
  },
  {
    nombre: "Pulpo a la Marganzo",
    descripcion: "Nuestra receta insignia: pulpo tierno bañado en una salsa marinera única de la casa.",
    categoria: "mariscos",
    image: "/images/pulpo-maya-en-recado-negro-con-tostada-crujiente.jpg",
    destacado: true,
  },
  {
    nombre: "Pulpo Maya a la Parrilla",
    descripcion: "Pulpo a las brasas marinado en especias campechanas, con cebolla asada y romero.",
    categoria: "mariscos",
    image: "/images/pulpo-con-castacan.jpg",
  },
  {
    nombre: "Pulpo en su Tinta",
    descripcion: "Pulpo cocinado lentamente en su propia tinta con un sofrito mediterráneo.",
    categoria: "mariscos",
    image: "/images/pulpo-maya-en-recado-negro-con-tostada-crujiente.jpg",
  },
  {
    nombre: "Camarones al Mojo de Ajo",
    descripcion: "Camarones del Golfo salteados con ajo dorado, mantequilla y perejil.",
    categoria: "mariscos",
    image: "/images/camarones-de-coco.jpg",
  },
  {
    nombre: "Camarones al Ajillo",
    descripcion: "Camarones en aceite de oliva con chile guajillo seco y ajo crujiente.",
    categoria: "mariscos",
    image: "/images/camarones-de-coco.jpg",
  },
  {
    nombre: "Camarones Empanizados",
    descripcion: "Camarones jumbo empanizados al estilo Marganzo, dorados y crujientes.",
    categoria: "mariscos",
    image: "/images/camarones-de-coco.jpg",
  },
  {
    nombre: "Manos de Cangrejo Moro",
    descripcion: "Manos de cangrejo moro frescas del Golfo, servidas con mantequilla derretida.",
    categoria: "mariscos",
    image: "/images/almejas-frescas.jpg",
  },
  {
    nombre: "Ostiones Naturales",
    descripcion: "Ostiones frescos al natural, servidos con limón, salsa picante y galletas saladas.",
    categoria: "mariscos",
    image: "/images/almejas-frescas.jpg",
  },
  {
    nombre: "Queso Relleno de Mariscos",
    descripcion: "Variante marinera del clásico queso relleno, con camarón, pulpo y pescado.",
    categoria: "mariscos",
    image: "/images/queso-relleno.jpg",
  },

  // ============== PESCADOS ==============
  {
    nombre: "Filete al Mojo de Ajo",
    descripcion: "Filete de pescado fresco dorado en mantequilla con ajo y un toque de limón.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
    destacado: true,
  },
  {
    nombre: "Filete Tikin Xik",
    descripcion: "Filete marinado en achiote y naranja agria, asado a las brasas al estilo maya.",
    categoria: "pescados",
    image: "/images/pollo-pibil.jpg",
  },
  {
    nombre: "Filete al Ajillo",
    descripcion: "Filete de pescado salteado con chile guajillo seco, aceite de oliva y ajo.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
  },
  {
    nombre: "Filete Empanizado",
    descripcion: "Filete crujiente empanizado al estilo de la casa, servido con arroz y ensalada.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
  },
  {
    nombre: "Filete en Verde",
    descripcion: "Filete bañado en una salsa verde de hierbas frescas, chile poblano y cilantro.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
  },
  {
    nombre: "Filete Puerta del Mar",
    descripcion: "Filete coronado con un sofrito marinero de camarón, calamar y pulpo.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
  },
  {
    nombre: "Filete a la Plancha",
    descripcion: "Filete a la plancha con aceite de oliva, sal de mar y limón fresco.",
    categoria: "pescados",
    image: "/images/filete-al-mojo-de-ajo.jpg",
  },

  // ============== CARNES Y AVES ==============
  {
    nombre: "Pollo Marganzo",
    descripcion: "Pechuga rellena al estilo de la casa, bañada en salsa especial.",
    categoria: "carnes",
    image: "/images/pollo-marganzo.jpg",
    destacado: true,
  },
  {
    nombre: "Chile en Nogada",
    descripcion: "Chile poblano relleno bañado en salsa de nuez y decorado con granada — tradición mexicana.",
    categoria: "carnes",
    image: "/images/chile-en-nogada.jpg",
  },
  {
    nombre: "Puntas de Albañil",
    descripcion: "Puntas de res guisadas con chile chipotle, jitomate y especias caseras.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Filete Marganzo",
    descripcion: "Medallón de res en salsa de la casa, acompañado de papas rústicas y verduras.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Mar y Tierra con Camarones",
    descripcion: "Medallón de res a la parrilla con camarones al ajillo — lo mejor de dos mundos.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Medallón de Filete de Res",
    descripcion: "Corte fino de res a la parrilla, con guarnición de vegetales y puré.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Arrachera",
    descripcion: "Arrachera marinada y asada a la parrilla, con guacamole y frijol charro.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Res Tampiqueña",
    descripcion: "Tampiqueña clásica: bistec asado, enchilada, frijoles y rajas con queso.",
    categoria: "carnes",
    image: "/images/puntas-de-albanil.jpg",
  },
  {
    nombre: "Pechuga en Salsa de Lima",
    descripcion: "Pechuga jugosa en una salsa cremosa de lima yucateca.",
    categoria: "carnes",
    image: "/images/pollo-marganzo.jpg",
  },
  {
    nombre: "Fajita de Pollo",
    descripcion: "Pollo a la plancha con pimientos, cebolla y tortillas calientes.",
    categoria: "carnes",
    image: "/images/pollo-marganzo.jpg",
  },

  // ============== OTRAS DELICIAS (pastas y especiales) ==============
  {
    nombre: "Espagueti Marganzo",
    descripcion: "Pasta al estilo de la casa con mariscos del Golfo y una salsa cremosa única.",
    categoria: "otras",
    image: "/images/espaguetti-marganzo.jpg",
    destacado: true,
  },
  {
    nombre: "Ravioles de Jaiba",
    descripcion: "Ravioles rellenos de jaiba fresca, bañados en salsa de la casa.",
    categoria: "otras",
    image: "/images/ravioles-de-jaiba.jpg",
  },
  {
    nombre: "Arroz con Camarones",
    descripcion: "Arroz dorado con camarones del Golfo, pimientos y especias.",
    categoria: "otras",
    image: "/images/camarones-de-coco.jpg",
  },
  {
    nombre: "Risotto Campechano",
    descripcion: "Risotto cremoso con sabores y mariscos típicos campechanos.",
    categoria: "otras",
    image: "/images/espaguetti-marganzo.jpg",
  },

  // ============== DESAYUNOS ==============
  {
    nombre: "Huevos Bendecidos",
    descripcion: "Receta especial de huevos al estilo Marganzo — perfectos para empezar el día.",
    categoria: "desayunos",
    image: "/images/huevos-bendecidos.jpg",
  },
  {
    nombre: "Omelette de Claras con Nopal y Queso Panela",
    descripcion: "Omelette ligero de claras de huevo con nopal asado y queso panela fresco.",
    categoria: "desayunos",
    image: "/images/omelette-de-claras-con-nopal-y-queso-panela.jpg",
  },
  {
    nombre: "Hot Cakes",
    descripcion: "Hot cakes esponjosos servidos con mantequilla y miel de maple natural.",
    categoria: "desayunos",
    image: "/images/hotcakes.jpg",
  },

  // ============== POSTRES ==============
  {
    nombre: "Pastel de Queso Edam con Ate de Guayaba",
    descripcion: "Nuestro postre insignia: cheesecake de auténtico queso edam holandés con ate de guayaba.",
    categoria: "postres",
    image: "/images/pastel-de-queso-edam-con-ate-de-guayaba.jpg",
    destacado: true,
  },
  {
    nombre: "Pastel de Chocolate Artesanal",
    descripcion: "Pastel de chocolate intenso, hecho en casa con cacao seleccionado.",
    categoria: "postres",
    image: "/images/pastel-de-chocolate.jpg",
  },
  {
    nombre: "Chocolate Artesanal",
    descripcion: "Bebida de chocolate caliente artesanal preparada al momento.",
    categoria: "postres",
    image: "/images/chocolate-artesanal.jpg",
  },
  {
    nombre: "Flan de la Casa",
    descripcion: "Flan napolitano tradicional con caramelo de la casa, suave y cremoso.",
    categoria: "postres",
    image: "/images/pastel-de-chocolate.jpg",
  },
  {
    nombre: "Crema de Coco",
    descripcion: "Postre frío de coco fresco, ligero y refrescante para cerrar la comida.",
    categoria: "postres",
    image: "/images/pastel-de-queso-edam-con-ate-de-guayaba.jpg",
  },
  {
    nombre: "Pay de Coco con Merengue",
    descripcion: "Pay de coco rallado coronado con un merengue dorado al horno.",
    categoria: "postres",
    image: "/images/pastel-de-queso-edam-con-ate-de-guayaba.jpg",
  },
  {
    nombre: "Pan de Elote",
    descripcion: "Pan de elote casero, esponjoso y con un dulzor delicado natural.",
    categoria: "postres",
    image: "/images/pastel-de-chocolate.jpg",
  },
];

// Lista derivada: platillos destacados (para mostrar en la home).
export const platillosDestacados = platillos.filter((p) => p.destacado);
