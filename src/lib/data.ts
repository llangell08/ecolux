import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Category = {
  name: string;
  href: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  model: string;
  description: string;
  category: string;
  image: ImagePlaceholder;
  specs: Record<string, string>;
};

export const categories: Category[] = [
  { name: 'Solar LED Street Light', href: '/products?category=solar-street-light' },
  { name: 'Solar LED Floodlight', href: '/products?category=solar-floodlight' },
  { name: 'Iluminación Interior', href: '/products?category=interior' },
  { name: 'Bombillas LED (Filamento)', href: '/products?category=bombillas' },
  { name: 'Tubos LED T8/T5', href: '/products?category=tubos' },
  { name: 'Iluminación Exterior', href: '/products?category=exterior' },
  { name: 'Luces de Emergencia', href: '/products?category=emergencia' },
  { name: 'Luces Decorativas', href: '/products?category=decorativas' },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'bombilla-filamento-a60',
    name: 'Bombilla Filamento A60',
    model: 'MS-206A',
    description: 'Bombilla de filamento LED de alta eficiencia con diseño clásico A60. Perfecta para iluminación decorativa y ambiental con un bajo consumo de energía.',
    category: 'bombillas',
    image: PlaceHolderImages.find((img) => img.id === 'product-bulb')!,
    specs: {
      Potencia: '4W',
      Voltaje: '110-240V',
      'Temperatura de Color': '2700K',
      'Flujo Luminoso': '400lm',
    }
  },
  {
    id: '2',
    slug: 'solar-street-light',
    name: 'Solar Street Light',
    model: 'SSL-500W',
    description: 'Luminaria solar para alumbrado público de 500W con panel de alta eficiencia y batería de larga duración. Encendido automático al anochecer.',
    category: 'solar-street-light',
    image: PlaceHolderImages.find((img) => img.id === 'product-solar-street')!,
    specs: {
      Potencia: '500W',
      'Panel Solar': 'Policristalino 6V/25W',
      Batería: 'Litio 3.2V/20Ah',
      'Tiempo de Carga': '6-8 horas',
    }
  },
  {
    id: '3',
    slug: 'ufo-highbay-light',
    name: 'UFO HighBay Light',
    model: 'HB-UFO-150',
    description: 'Luz industrial tipo UFO de 150W para naves y almacenes. Alta luminosidad y disipación de calor eficiente para uso intensivo.',
    category: 'interior',
    image: PlaceHolderImages.find((img) => img.id === 'product-ufo-highbay')!,
    specs: {
      Potencia: '150W',
      Eficiencia: '150 lm/W',
      'Ángulo de Apertura': '120°',
      'Protección IP': 'IP65',
    }
  },
  {
    id: '4',
    slug: 'tubo-led-t8',
    name: 'Tubo LED T8',
    model: 'T8-18W-120',
    description: 'Tubo LED T8 de 18W y 120cm. Reemplazo directo de tubos fluorescentes, ofreciendo hasta un 60% de ahorro de energía.',
    category: 'tubos',
    image: PlaceHolderImages.find((img) => img.id === 'product-led-tube')!,
    specs: {
      Potencia: '18W',
      Longitud: '120cm',
      'Tipo de Conexión': 'Un solo extremo',
      'Vida Útil': '30,000 horas',
    }
  },
  {
    id: '5',
    slug: 'solar-led-floodlight',
    name: 'Solar LED Floodlight',
    model: 'SFL-100W',
    description: 'Reflector LED solar de 100W con sensor de movimiento y control remoto. Ideal para jardines, patios y zonas de seguridad.',
    category: 'solar-floodlight',
    image: PlaceHolderImages.find((img) => img.id === 'product-floodlight')!,
    specs: {
      Potencia: '100W',
      'Panel Solar': 'Policristalino 5V/15W',
      Batería: 'Litio 3.2V/10Ah',
      'Control Remoto': 'Sí',
    }
  },
  {
    id: '6',
    slug: 'luz-de-emergencia',
    name: 'Luz de Emergencia',
    model: 'EMG-3W',
    description: 'Luminaria de emergencia LED de 3W con batería de respaldo de 90 minutos. Cumple con normativas de seguridad.',
    category: 'emergencia',
    image: PlaceHolderImages.find((img) => img.id === 'product-emergency')!,
    specs: {
      Potencia: '3W',
      'Autonomía': '90 minutos',
      'Tiempo de Carga': '24 horas',
      'Montaje': 'Pared o techo',
    }
  },
  {
    id: '7',
    slug: 'luces-decorativas-led',
    name: 'Luces Decorativas LED',
    model: 'DEC-STR-10M',
    description: 'Guirnalda de luces LED de 10 metros para uso interior y exterior. Perfecta para eventos y decoración festiva.',
    category: 'decorativas',
    image: PlaceHolderImages.find((img) => img.id === 'product-decorative')!,
    specs: {
      Longitud: '10 metros',
      'Cantidad de LED': '100',
      'Uso': 'Interior/Exterior',
      'Alimentación': 'Enchufe',
    }
  },
  {
    id: '8',
    slug: 'reflector-exterior',
    name: 'Reflector Exterior',
    model: 'EXT-FL-200W',
    description: 'Potente reflector de 200W para la iluminación de exteriores. Su diseño robusto es ideal para fachadas, monumentos y grandes áreas.',
    category: 'exterior',
    image: PlaceHolderImages.find(p => p.id === 'product-floodlight')!,
    specs: {
        Potencia: '200W',
        Voltaje: '100-277V',
        'Protección IP': 'IP66',
        CRI: '>80',
    },
  }
];
