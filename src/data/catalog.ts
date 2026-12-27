export type Product = {
  name: string;
  brand: string;
  kind: string;
  size?: string;
  description: string;
  price?: number;
  previousPrice?: number;
  images: string[];
  featured?: boolean;
  gender?: 'Ella' | 'Él' | 'Unisex';
};

export const whatsappNumbers = [
  { label: '+51 970 992 884', phone: '51970992884' }
];

export const whatsappLink = (message: string, phone = whatsappNumbers[0].phone) =>
  'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);

const image = (path: string) => '/eduard/' + path;

export const products: Product[] = [
  {
    name: 'Lamar Bombshell',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Fragancia femenina de frasco rosado con perla, elegante y delicada.',
    price: 135.99,
    previousPrice: 150,
    images: [
      image('catalogo/lamar/lamar-bombshell.webp'),
      image('catalogo/lamar/lamar%20ia.webp'),
      image('catalogo/lamar/lamar%20plaza.webp'),
    ],
    featured: true,
    gender: 'Ella',
  },
  {
    name: 'Pure Gold',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    description: 'Frasco negro y dorado con tapa de corona; presencia lujosa y llamativa.',
    price: 150,
    images: [
      image('catalogo/pure%20gold/pure-gold.webp'),
      image('catalogo/pure%20gold/pure%20gold%20ia.webp'),
    ],
    featured: true,
    gender: 'Ella'
  },
  {
    name: 'Crystal Garnate',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    description: 'Ciruela y grosella roja con un corazón de rosa, jazmín y azafrán sobre madera de ámbar.',
    price: 150,
    images: [
      image('catalogo/crystal/cristal%20garnate.webp'),
      image('catalogo/crystal/crystal%20garnate%20ia.webp'),
    ],
    featured: true,
    gender: 'Ella',
  },
  {
    name: 'Gelato Very Berry Strawberry',
    brand: 'Amaran',
    kind: 'Eau de Parfum',
    size: '30 ml',
    description: 'Dulce y juguetona, con frasco en forma de cono de helado.',
    price: 170,
    images: [
      image('catalogo/gelato/gelato.webp'),
      image('catalogo/gelato/gelato%20ia.webp'),
    ],
    featured: true,
    gender: 'Ella',
  },
  {
    name: 'Royale Rubinia',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '80 ml',
    description: 'Frasco rojo rubí con tapa de águila dorada; una presencia intensa y sofisticada.',
    price: 140,
    previousPrice: 165,
    images: [
      image('catalogo/royale/royale%20rubina.webp'),
      image('catalogo/royale/royale%20rubinia%20ia.webp'),
    ],
    featured: true,
    gender: 'Ella',
  },
  {
    name: 'Body Spray Zakat',
    brand: 'Zakat',
    kind: 'Body Spray',
    description: '1 por S/ 49.90 o 2 por S/ 80.00.',
    price: 49.9,
    images: [
      image('catalogo/body%20spray/body%20spray%20(1).webp'),
      image('catalogo/body%20spray/body%20spray%20(2).webp'),
      image('catalogo/body%20spray/body%20spray%20(3).webp'),
      image('catalogo/body%20spray/body%20spray%20(4).webp'),
    ],
  },
  {
    name: 'Kingdom Imperial',
    brand: 'Kingdom',
    kind: 'Eau de Parfum',
    description: 'Fragancia majestuosa, sofisticada y duradera.',
    price: 169,
    previousPrice: 180,
    images: [image('catalogo/kingdom/kingdom imperial plaza.webp')],
    gender: 'Él',
  },
  {
    name: 'Kingdom of King',
    brand: 'Kingdom',
    kind: 'Eau de Parfum',
    description: 'Fragancia majestuosa, sofisticada y duradera.',
    price: 169,
    previousPrice: 180,
    images: [image('catalogo/kingdom/kingdom of king plaza.webp')],
    gender: 'Él',
  },
  {
    name: 'MandarinSky',
    brand: 'Odyssey',
    kind: 'Eau de Parfum',
    description: 'Una explosión cítrica con un toque sofisticado.',
    price: 169,
    images: [image('catalogo/mandarinsky/mandarinsky plaza.webp')],
    gender: 'Él',
  },
  {
    name: 'Turbo Ignite',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Atracción y energía en una sola fragancia',
    price: 150,
    previousPrice: 170,
    images: [
      image('catalogo/turbo/turbo ignite.webp'),
    ],
    gender: 'Ella',
  },
  {
    name: 'Turbo Sport',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Frescura y elegancia en cada esencia.',
    price: 150,
    previousPrice: 170,
    images: [
      image('catalogo/turbo/turbo sport.webp')
    ],
    gender: 'Ella',
  },
  {
    name: 'Turbo Suzuka',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Femenino y dulce que mezcla frutas tropicales como pitahaya y piña con flores blancas y un fondo cremoso de vainilla.',
    price: 150,
    previousPrice: 170,
    images: [
      image('catalogo/turbo/turbo suzuka.webp')
    ],
    gender: 'Ella',
  },
  {
    name: 'Turbo Boost',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Fresco y limpio que mezcla menta verde y lavanda con un fondo amaderado de cedro, sándalo y ambroxán.',
    price: 150,
    previousPrice: 170,
    images: [image('catalogo/turbo/turbo boost.webp')],
    gender: 'Él',
  },
  {
    name: 'Turbo Energy',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Con larga duración que mezcla frescura cítrica de mandarina y naranja con un fondo dulce de caramelo y maderas.',
    price: 150,
    previousPrice: 170,
    images: [image('catalogo/turbo/turbo energy.webp')],
    gender: 'Él',
  },
  {
    name: 'Turbo Final Lap',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Fresco y limpio que combina notas marinas y saladas con un fondo amaderado suave de sándalo y ambroxán.',
    price: 150,
    previousPrice: 170,
    images: [image('catalogo/turbo/turbo final lap.webp')],
    gender: 'Él',
  },
  {
    name: 'Zakat Z36',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    description: 'Mezcla cacao y avellana tostada con flores blancas y un fondo cremoso de caramelo y cedro.',
    price: 150,
    images: [image('catalogo/zakat/z36.webp')],
  },
  {
    name: 'Zakat Z23',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    description: 'Mezcla mango jugoso, limón y un toque picante de jengibre con un fondo cálido de maderas, ámbar y almizcle.',
    price: 150,
    images: [image('catalogo/zakat/z23.webp')],
  },
  {
    name: 'His Confession',
    brand: 'Lattafa',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Frasco escultural con busto negro y dorado; una pieza de colección.',
    price: 180,
    previousPrice: 200,
    images: [
      image('catalogo/his%20confession/his%20confession.webp'),
      image('catalogo/his%20confession/his%20confession%20ia.webp'),
    ],
    gender: 'Él',
  },
  {
    name: 'Khamrah',
    brand: 'Lattafa',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Una fragancia envolvente con carácter y elegancia.',
    price: 169,
    previousPrice: 180,
    images: [
      image('catalogo/khamrah.webp')
    ]
  },
  {
    name: 'Asad Bourbon',
    brand: 'Lattafa',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Frasco marrón con medallón de león; carácter cálido y masculino.',
    price: 169,
    previousPrice: 190,
    images: [image('catalogo/asad%20bourbon.webp')],
    gender: 'Él',
  },
  {
    name: 'Hawas Fire',
    brand: 'Rasasi',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Frasco rojo degradado con tapa de textura de serpiente.',
    price: 185,
    previousPrice: 200,
    images: [image('catalogo/hawas/hawas.webp')],
    gender: 'Él',
  },
  {
    name: 'Hawas Ice',
    brand: 'Rasasi',
    kind: 'Eau de Parfum',
    size: '100 ml',
    description: 'Perfume fresco, dulce y acuático (con manzana, ciruela y cítricos), potencia y versatilidad para el día a día o climas cálidos.',
    price: 170,
    images: [image('catalogo/hawas/hawas ice.webp')],
    gender: 'Él',
  },
  {
    name: 'Yazan Drift',
    brand: 'Zakat',
    kind: 'Eau de Parfum',
    description: 'Frasco ahumado con medallón dorado; aire nocturno y elegante.',
    price: 180,
    images: [
      image('catalogo/yazan/yazan%20drift.webp'),
      image('catalogo/yazan/yazan%20drift%20ia.webp'),
    ],
    gender: 'Él',
  },
  {
    name: 'Ghazal Ethereal',
    brand: 'Zakat Parfums',
    kind: 'Eau de Parfum',
    description: 'Cítricos y acordes acuáticos con matices florales, almizcle, maderas suaves y ámbar.',
    price: 150,
    images: [
      image('catalogo/ghazal%20ethereal/ghazal%20ethereal.webp'),
      image('catalogo/ghazal%20ethereal/ghazal%20ethereal%20ia.webp'),
    ],
    gender: 'Él',
  },
  {
    name: 'Al Awwal',
    brand: 'Zakat',
    kind: 'Eau de Parfum · Concentrado',
    description: 'Concentrado de larga duración, con tapa dorada y borla negra.',
    price: 150,
    images: [
      image('catalogo/al%20awwal.webp'),
      image('catalogo/al ambar ia.webp'),
    ],
    gender: 'Él',
  },
  {
    name: 'Astoria Midnight',
    brand: 'Zakat Signature',
    kind: 'Eau de Parfum',
    description: 'Frasco cúbico en acabado mármol negro; sobrio y misterioso.',
    price: 170,
    images: [
      image('catalogo/astoria/astoria%20midnight.webp'),
      image('catalogo/astoria/astoria%20midnight%20ia.webp'),
    ],
    gender: 'Él',
  },
  {
    name: 'Astoria Celestial',
    brand: 'Zakat Signature',
    kind: 'Eau de Parfum',
    description: 'Frasco cúbico azul con vetas doradas; fresco y distinguido.',
    price: 170,
    images: [
      image('catalogo/astoria/astoria%20celestial.webp'),
      image('catalogo/astoria/astoria%20celestial%20ia.webp'),
    ],
    gender: 'Él',
  },
];

export const featuredProducts = products.filter((product) => product.featured);
