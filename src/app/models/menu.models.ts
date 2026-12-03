export interface PriceOption {
  /** Nombre corto o preparación: "CH", "MD", "GR", "A la Diabla", "Relleno" */
  label: string;
  /** Precio en MXN. Si es null/undefined/<=0, la UI no imprime "$" */
  price?: number | null;
  /** Texto alterno si no lleva precio fijo (ej. "Según tamaño") */
  priceNote?: string;
  /** Detalle específico de esta preparación */
  description?: string;
  /** Foto opcional específica de esta variante (.webp) */
  image?: string | null;
  /** Permite desactivar solo una variante sin borrarla */
  available?: boolean;
}

export interface Dish {
  id: string;
  /** ÚNICO campo estrictamente obligatorio */
  name: string;
  shortDescription?: string;
  /** Descripción ampliada para el Bottom Sheet */
  longDescription?: string;
  /** Guarnición específica si difiere de la nota general de la sección */
  accompaniment?: string;
  /** Precio único (si el platillo no usa variantes) */
  price?: number | null;
  /** Aviso destacado de precio (ej. "El precio depende del tamaño") */
  priceNote?: string;
  /** Tamaños o estilos de preparación */
  variants?: PriceOption[];
  /** Ruta a imagen futura (ej. "images/dishes/coctel-tradicional.webp") */
  image?: string | null;
  /** Etiqueta destacada opcional (ej. "Favorito", "Picante") */
  badge?: string;
  /** Default true; ponlo en false para ocultar el platillo temporalmente */
  available?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  /** Texto corto para el botón de navegación superior */
  navLabel?: string;
  /** Nota informativa debajo del título (ej. guarniciones incluidas) */
  subtitleNote?: string;
  items: Dish[];
}

export interface TransferInfo {
  bank?: string;
  holder?: string;
  /** Puede escribirse con o sin espacios; al copiar siempre se limpian */
  clabe?: string;
  referenceNote?: string;
}

export interface ScheduleRule {
  /** 0 = Domingo, 1 = Lunes ... 6 = Sábado */
  dayOfWeek: number;
  /** Hora en formato 24h (ej. 9 para 9:00 am) */
  openHour: number;
  /** Hora en formato 24h (ej. 16 para 4:00 pm) */
  closeHour: number;
}

export interface BusinessConfig {
  name: string;
  tagline?: string;
  logoHorizontalPath?: string;
  logoIconPath?: string;
  logoHorizontalNegativoPath?: string;
  logoIconNegativoPath?: string;
  seafoodList?: string[];
  scheduleText: string;
  scheduleRule?: ScheduleRule;
  phoneDisplay?: string;
  /** Solo dígitos para tel: y copiado limpio */
  phoneRaw?: string;
  facebookUrl?: string;
  facebookLabel?: string;
  addressText?: string;
  /** Enlace corto de Google Maps ("Compartir" -> Copiar enlace) */
  mapsDirectUrl?: string;
  /** URL del atributo src dentro de "Compartir" -> "Insertar un mapa" */
  mapsEmbedUrl?: string;
  transferInfo?: TransferInfo;
}
