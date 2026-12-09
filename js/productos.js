/*
 * TecnoAndes - Catálogo virtual
 * Datos del catálogo (24 artículos, 6 categorías).
 * Responsable: Gerente de soporte (tarea T18).
 *
 * Nota de diseño: el modelo de datos se definió como JSON (T14). Se guarda
 * en un archivo .js y no en un .json porque fetch() falla al abrir la página
 * con file:// y queremos que el prototipo funcione sin servidor.
 */
const PRODUCTOS = [
  // ---------- Portátiles
  { codigo: "P01", nombre: "Portátil Andes Book 14", categoria: "Portátiles", marca: "Lenovo", precio: 2899000, stock: 7, imagen: "img/p01.svg",
    descripcion: "Portátil liviano para estudio y oficina, con buena batería y pantalla Full HD.",
    caracteristicas: { Procesador: "Intel Core i5 de 12.ª gen.", RAM: "16 GB", Almacenamiento: "512 GB SSD", Pantalla: "14\" FHD", Peso: "1,4 kg" } },
  { codigo: "P02", nombre: "Portátil Gamer Cóndor 15", categoria: "Portátiles", marca: "Asus", precio: 4899000, stock: 3, imagen: "img/p02.svg",
    descripcion: "Equipo para juegos y diseño con tarjeta de video dedicada.",
    caracteristicas: { Procesador: "AMD Ryzen 7", RAM: "16 GB", Almacenamiento: "1 TB SSD", Video: "RTX 4060 8 GB", Pantalla: "15,6\" 144 Hz" } },
  { codigo: "P03", nombre: "Ultrabook Nevado 13", categoria: "Portátiles", marca: "HP", precio: 3599000, stock: 5, imagen: "img/p03.svg",
    descripcion: "Ultrabook de aluminio con teclado retroiluminado y lector de huella.",
    caracteristicas: { Procesador: "Intel Core i7", RAM: "16 GB", Almacenamiento: "512 GB SSD", Pantalla: "13,3\" OLED", Peso: "1,2 kg" } },
  { codigo: "P04", nombre: "Portátil Estudiante 15", categoria: "Portátiles", marca: "Acer", precio: 1699000, stock: 12, imagen: "img/p04.svg",
    descripcion: "Opción económica para tareas, clases virtuales y ofimática.",
    caracteristicas: { Procesador: "Intel Core i3", RAM: "8 GB", Almacenamiento: "256 GB SSD", Pantalla: "15,6\" HD", Peso: "1,8 kg" } },

  // ---------- Celulares
  { codigo: "C01", nombre: "Celular Galaxy A55", categoria: "Celulares", marca: "Samsung", precio: 1799000, stock: 15, imagen: "img/c01.svg",
    descripcion: "Gama media con cámara de 50 MP y pantalla AMOLED.",
    caracteristicas: { Pantalla: "6,6\" AMOLED", Almacenamiento: "256 GB", RAM: "8 GB", Cámara: "50 MP", Batería: "5000 mAh" } },
  { codigo: "C02", nombre: "Celular Redmi Note 13", categoria: "Celulares", marca: "Xiaomi", precio: 1099000, stock: 20, imagen: "img/c02.svg",
    descripcion: "Buena relación precio y desempeño, con carga rápida.",
    caracteristicas: { Pantalla: "6,67\" AMOLED", Almacenamiento: "256 GB", RAM: "8 GB", Cámara: "108 MP", Batería: "5000 mAh" } },
  { codigo: "C03", nombre: "Celular Moto G84", categoria: "Celulares", marca: "Motorola", precio: 1199000, stock: 9, imagen: "img/c03.svg",
    descripcion: "Android limpio, parlantes estéreo y resistencia al agua.",
    caracteristicas: { Pantalla: "6,5\" pOLED", Almacenamiento: "256 GB", RAM: "12 GB", Cámara: "50 MP", Batería: "5000 mAh" } },
  { codigo: "C04", nombre: "Celular iPhone 15", categoria: "Celulares", marca: "Apple", precio: 4299000, stock: 4, imagen: "img/c04.svg",
    descripcion: "Smartphone de gama alta con conector USB-C.",
    caracteristicas: { Pantalla: "6,1\" OLED", Almacenamiento: "128 GB", Cámara: "48 MP", Conector: "USB-C", Batería: "3349 mAh" } },

  // ---------- Audio
  { codigo: "A01", nombre: "Audífonos inalámbricos Bruma", categoria: "Audio", marca: "Sony", precio: 699000, stock: 10, imagen: "img/a01.svg",
    descripcion: "Diadema con cancelación de ruido y 30 horas de batería.",
    caracteristicas: { Tipo: "Diadema", Conexión: "Bluetooth 5.2", Cancelación: "Sí", Batería: "30 h" } },
  { codigo: "A02", nombre: "Audífonos de botón Colibrí", categoria: "Audio", marca: "JBL", precio: 259000, stock: 18, imagen: "img/a02.svg",
    descripcion: "Audífonos de botón con estuche de carga y resistencia al sudor.",
    caracteristicas: { Tipo: "De botón", Conexión: "Bluetooth 5.3", Cancelación: "No", Batería: "24 h con estuche" } },
  { codigo: "A03", nombre: "Parlante portátil Cumbia", categoria: "Audio", marca: "JBL", precio: 429000, stock: 8, imagen: "img/a03.svg",
    descripcion: "Parlante resistente al agua, ideal para paseos.",
    caracteristicas: { Potencia: "20 W", Conexión: "Bluetooth", Resistencia: "IP67", Batería: "12 h" } },
  { codigo: "A04", nombre: "Barra de sonido Llanos", categoria: "Audio", marca: "LG", precio: 899000, stock: 0, imagen: "img/a04.svg",
    descripcion: "Barra de sonido 2.1 con subwoofer inalámbrico.",
    caracteristicas: { Canales: "2.1", Potencia: "300 W", Conexión: "HDMI ARC y Bluetooth" } },

  // ---------- Accesorios de computador
  { codigo: "X01", nombre: "Mouse inalámbrico Ergo", categoria: "Accesorios", marca: "Logitech", precio: 89000, stock: 30, imagen: "img/x01.svg",
    descripcion: "Mouse ergonómico silencioso con receptor USB.",
    caracteristicas: { Conexión: "USB 2,4 GHz", DPI: "1000", Pilas: "1 AA" } },
  { codigo: "X02", nombre: "Teclado mecánico Páramo", categoria: "Accesorios", marca: "Redragon", precio: 219000, stock: 14, imagen: "img/x02.svg",
    descripcion: "Teclado mecánico en español con iluminación RGB.",
    caracteristicas: { Interruptores: "Rojos", Distribución: "Español (LA)", Iluminación: "RGB" } },
  { codigo: "X03", nombre: "Monitor 24\" Sabana", categoria: "Accesorios", marca: "Samsung", precio: 699000, stock: 6, imagen: "img/x03.svg",
    descripcion: "Monitor IPS Full HD con bordes delgados.",
    caracteristicas: { Tamaño: "24\"", Panel: "IPS", Resolución: "1920 x 1080", Frecuencia: "75 Hz" } },
  { codigo: "X04", nombre: "Disco externo 1 TB Guadua", categoria: "Accesorios", marca: "Western Digital", precio: 279000, stock: 11, imagen: "img/x04.svg",
    descripcion: "Disco duro portátil para copias de seguridad.",
    caracteristicas: { Capacidad: "1 TB", Conexión: "USB 3.0", Tipo: "HDD" } },

  // ---------- Gaming
  { codigo: "G01", nombre: "Consola PlayStation 5 Slim", categoria: "Gaming", marca: "Sony", precio: 2799000, stock: 2, imagen: "img/g01.svg",
    descripcion: "Consola de última generación con lector de discos.",
    caracteristicas: { Almacenamiento: "1 TB", Resolución: "4K", Incluye: "1 control" } },
  { codigo: "G02", nombre: "Control inalámbrico Volcán", categoria: "Gaming", marca: "Microsoft", precio: 289000, stock: 9, imagen: "img/g02.svg",
    descripcion: "Control compatible con consola y PC.",
    caracteristicas: { Conexión: "Bluetooth y USB-C", Compatibilidad: "Xbox y PC" } },
  { codigo: "G03", nombre: "Silla gamer Quetzal", categoria: "Gaming", marca: "Cougar", precio: 899000, stock: 4, imagen: "img/g03.svg",
    descripcion: "Silla reclinable con soporte lumbar y cervical.",
    caracteristicas: { Reclinación: "180°", Material: "Cuero sintético", PesoMáximo: "120 kg" } },
  { codigo: "G04", nombre: "Audífonos gamer Jaguar", categoria: "Gaming", marca: "HyperX", precio: 349000, stock: 13, imagen: "img/g04.svg",
    descripcion: "Audífonos con micrófono desmontable y sonido envolvente.",
    caracteristicas: { Conexión: "USB y 3,5 mm", Sonido: "7.1 virtual", Micrófono: "Desmontable" } },

  // ---------- Hogar inteligente
  { codigo: "H01", nombre: "Bombillo inteligente Aurora", categoria: "Hogar inteligente", marca: "Xiaomi", precio: 69000, stock: 40, imagen: "img/h01.svg",
    descripcion: "Bombillo LED de colores controlado desde el celular.",
    caracteristicas: { Potencia: "9 W", Conexión: "Wi-Fi", Asistentes: "Google y Alexa" } },
  { codigo: "H02", nombre: "Parlante inteligente Echo Dot", categoria: "Hogar inteligente", marca: "Amazon", precio: 249000, stock: 16, imagen: "img/h02.svg",
    descripcion: "Parlante con asistente de voz para controlar el hogar.",
    caracteristicas: { Asistente: "Alexa", Conexión: "Wi-Fi y Bluetooth" } },
  { codigo: "H03", nombre: "Cámara de seguridad Centinela", categoria: "Hogar inteligente", marca: "TP-Link", precio: 159000, stock: 10, imagen: "img/h03.svg",
    descripcion: "Cámara Wi-Fi con visión nocturna y detección de movimiento.",
    caracteristicas: { Resolución: "2K", Visión: "Nocturna", Almacenamiento: "MicroSD hasta 256 GB" } },
  { codigo: "H04", nombre: "Enchufe inteligente Chispa", categoria: "Hogar inteligente", marca: "TP-Link", precio: 59000, stock: 25, imagen: "img/h04.svg",
    descripcion: "Enchufe con programación horaria y medición de consumo.",
    caracteristicas: { Conexión: "Wi-Fi", Corriente: "10 A", Medición: "Sí" } },
];
