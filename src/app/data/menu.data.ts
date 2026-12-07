import { MenuCategory } from '../models/menu.models';

/**
 * CATÁLOGO DEL MENÚ — MARISCOS MARIO'S
 * -------------------------------------
 * Guía rápida de actualización:
 * 1. Para agregar precio: cambia `price: null` por un número (ej. `price: 120`).
 * 2. Para agregar foto: guarda el archivo .webp en `public/images/dishes/`
 *    y escribe la ruta en `image: 'images/dishes/mi-foto.webp'`.
 * 3. Para ocultar un platillo temporalmente sin borrarlo: agrega `available: false`.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'barra-fria',
    title: 'Barra Fría',
    navLabel: 'Barra Fría',
    items: [
      {
        id: 'coctel-tradicional',
        name: 'Cóctel Tradicional',
        shortDescription:
          'Incluye hasta 2 tipos de mariscos, cebolla, cilantro, aguacate, cátsup y galletas.',
        variants: [
          { label: 'Chico', price: null, image: "images/dishes/barra-fria/coctel-tradicional/coctel-chico.jpg" },
          { label: 'Mediano', price: null, image: "images/dishes/barra-fria/coctel-tradicional/coctel-mediano.jpg" },
          { label: 'Grande', price: null, image: "images/dishes/barra-fria/coctel-tradicional/coctel-grande.jpg"},
        ],
        image: "images/dishes/barra-fria/coctel-tradicional/coctel-grande.jpg",
      },
      {
        id: 'coctel-vuelve-a-la-vida',
        name: 'Cóctel Vuelve a la Vida',
        shortDescription:
          'Incluye todos nuestros tipos de mariscos, cebolla, cilantro, aguacate, cátsup y galletas.',
        badge: '',
        variants: [
          { label: 'Mediano', price: null, image: "images/dishes/barra-fria/coctel-tradicional/coctel-mediano.jpg" },
          { label: 'Grande', price: null, image: "images/dishes/barra-fria/coctel-tradicional/coctel-grande.jpg"},
        ],
        image: "images/dishes/barra-fria/coctel-tradicional/coctel-grande.jpg",
      },
      {
        id: 'ensalada-de-mariscos',
        name: 'Ensalada de Mariscos',
        shortDescription:
          'Incluye todos nuestros tipos de mariscos, cebolla, cilantro, jitomate, aguacate, mayonesa y totopos.',
        price: null,
        image: "images/dishes/barra-fria/ensalada-de-mariscos/ensalada.jpg",
      },
      {
        id: 'tostadas',
        name: 'Tostadas',
        shortDescription:
          'Incluye los tipos de mariscos de tu preferencia, col, jitomate, cebolla, cilantro y aguacate.',
        price: null,
        image: "images/dishes/barra-fria/tostadas/tostada.jpg",
      },
    ],
  },
  {
    id: 'caldos-y-sopas',
    title: 'Caldos y Sopas',
    navLabel: 'Caldos y Sopas',
    items: [
      {
        id: 'caldo-de-camaron',
        name: 'Caldo de Camarón',
        shortDescription: 'Incluye camarón, papa, zanahoria, cilantro, cebolla, aguacate y pan.',
        badge: 'Favorito',
        price: null,
        image: "images/dishes/caldos-y-sopas/caldo-de-camaron/caldo.jpg",
      },
      {
        id: 'sopa-de-mariscos',
        name: 'Sopa de Mariscos',
        shortDescription:
          'Incluye todos nuestros tipos de mariscos, papa, zanahoria, cilantro, cebolla, aguacate y pan.',
        price: null,
        image: "images/dishes/caldos-y-sopas/sopa-de-mariscos/sopa.jpg",
      },
      {
        id: 'cazuela-de-mariscos',
        name: 'Cazuela de Mariscos',
        shortDescription:
          'Incluye todos nuestros tipos de mariscos, queso, papa, zanahoria, cilantro, cebolla, aguacate y pan.',
        badge: '',
        price: null,
        image: "images/dishes/caldos-y-sopas/cazuela-de-mariscos/cazuela.jpg",
      },
    ],
  },
  {
    id: 'especialidades',
    title: 'Especialidades',
    navLabel: 'Especialidades',
    subtitleNote:
      'Incluyen arroz, papas fritas, ensalada y pan/totopos.',
    items: [
      {
        id: 'filete-empanizado',
        name: 'Filete Empanizado',
        badge: 'Favorito',
        accompaniment: 'Incluye arroz, papas fritas, ensalada y pan.',
        variants: [
          {
            label: 'Clásico',
            description: 'Filete de pescado empanizado dorado al momento.',
            price: null,
            image: "images/dishes/especialidades/filete-empanizado/filete-empanizado.jpg"
          },
          {
            label: 'Gratinado',
            description: 'Filete empanizado con queso derretido encima.',
            price: null,
            image: "images/dishes/especialidades/filete-empanizado/filete-empanizado-gratinado.jpg"
          },
          {
            label: 'A la Diabla',
            description: 'Filete empanizado bañado en salsa especial picosa.',
            price: null,
          },
          {
            label: 'Al Mojo de Ajo',
            description: 'Filete empanizado frito con ajo.',
            price: null,
          },
        ],
        image: "images/dishes/especialidades/filete-empanizado/filete-empanizado.jpg",
      },
      {
        id: 'filete-a-la-plancha',
        name: 'Filete a la Plancha',
        accompaniment: 'Incluye arroz, papas fritas, ensalada y pan.',
        variants: [
          {
            label: 'Clásico',
            description: 'Filete preparado a la plancha bien sazonado.',
            price: null,
          },
          {
            label: 'Relleno',
            description: 'Filete relleno de mariscos con queso derretido encima.',
            price: null,
            image: "images/dishes/especialidades/filete-a-la-plancha/filete-relleno.jpg"
          },
          {
            label: 'A la Diabla',
            description: 'Filete bañado en salsa especial picosa.',
            price: null,
          },
          {
            label: 'Al Mojo de Ajo',
            description: 'Filete frito con ajo.',
            price: null,
          },
        ],
        image: null,
      },
      {
        id: 'camarones',
        name: 'Camarones',
        accompaniment:
          'Incluyen arroz, papas fritas, ensalada y pan (empanizados añaden aderezo especial).',
        variants: [
          {
            label: 'Empanizados',
            description: 'Camarones empanizados acompañados con aderezo especial.',
            price: null,
            image: "images/dishes/especialidades/camarones/camarones-empanizados.jpg"
          },
          {
            label: 'A la Diabla',
            description: 'Camarones bañados en salsa especial picosa.',
            price: null,
            image: "images/dishes/especialidades/camarones/camarones-a-la-diabla.jpg"
          },
          {
            label: 'Al Mojo de Ajo',
            description: 'Camarones fritos con ajo.',
            price: null,
            image: "images/dishes/especialidades/camarones/camarones-al-mojo-de-ajo.jpg"
          },
        ],
        image: "images/dishes/especialidades/camarones/camarones-al-mojo-de-ajo.jpg",
      },
      {
        id: 'mariscadas',
        name: 'Mariscadas',
        accompaniment: 'Incluye arroz, papas fritas, ensalada y pan.',
        variants: [
          {
            label: 'A la Diabla',
            description: 'Todos nuestros tipos de mariscos bañados en salsa especial picosa.',
            price: null,
            image: "images/dishes/especialidades/mariscadas/mariscadas-a-la-diabla.jpg"
          },
          {
            label: 'Al Mojo de Ajo',
            description: 'Todos nuestros tipos de mariscos fritos con ajo.',
            price: null,
            image: "images/dishes/especialidades/mariscadas/mariscadas-al-mojo-de-ajo.jpg"
          },
        ],
        image: "images/dishes/especialidades/mariscadas/mariscadas-al-mojo-de-ajo.jpg",
      },
      {
        id: 'mojarra',
        name: 'Mojarra',
        priceNote: 'El precio depende del tamaño',
        accompaniment: 'Incluye arroz, papas fritas, ensalada y totopos.',
        variants: [
          {
            label: 'Frita',
            description: 'Mojarra frita dorada al punto.',
            price: null,
            image: "images/dishes/especialidades/mojarra/mojarra-frita.jpg"
          },
          {
            label: 'A la Diabla',
            description: 'Mojarra frita bañada en salsa especial picosa.',
            price: null,
            image: "images/dishes/especialidades/mojarra/mojarra-a-la-diabla.jpg"
          },
          {
            label: 'Al Mojo de Ajo',
            description: 'Mojarra frita con ajo.',
            price: null,
            image: "images/dishes/especialidades/mojarra/mojarra-al-mojo-de-ajo.jpg"
          },
        ],
        image: "images/dishes/especialidades/mojarra/mojarra-frita.jpg",
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    navLabel: 'Bebidas',
    items: [
      { id: 'limonada-naranjada', name: 'Limonada y Naranjada', price: null },
      { id: 'refrescos', name: 'Refrescos', price: null },
      { id: 'michelada', name: 'Michelada', price: null },
      { id: 'cerveza', name: 'Cerveza', price: null },
    ],
  },
];
