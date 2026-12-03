import { Dish, PriceOption, TransferInfo } from '../models/menu.models';

/**
 * Devuelve precio formateado SOLO si es un número finito mayor a 0.
 * Previene "$0", "$NaN", "$undefined" o signos "$" vacíos.
 */
export function formatPrice(price?: number | null): string | null {
  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
    return null;
  }
  const hasDecimals = price % 1 !== 0;
  return `$${hasDecimals ? price.toFixed(2) : Math.round(price)}`;
}

/** Limpia cualquier carácter no numérico de una CLABE o teléfono */
export function stripNonDigits(value?: string | null): string {
  return (value ?? '').replace(/\D+/g, '');
}

/** Formatea una CLABE en bloques legibles de 4 dígitos (ej. "0123 4567 8901 2345 67") */
export function formatClabeDisplay(clabe?: string | null): string {
  const digits = stripNonDigits(clabe);
  if (!digits) return '';
  return digits.replace(/(.{4})(?=.)/g, '$1 ');
}

/** Verifica si hay información bancaria útil para mostrar la opción de transferencia */
export function hasTransferData(info?: TransferInfo): boolean {
  if (!info) return false;
  return Boolean(stripNonDigits(info.clabe) || info.bank?.trim() || info.holder?.trim());
}

/** Filtra variantes activas */
export function getVisibleVariants(dish: Dish): PriceOption[] {
  return (dish.variants ?? []).filter((v) => v.available !== false);
}

/** Determina si vale la pena abrir el Bottom Sheet de detalle para un platillo */
export function isDishExpandable(dish: Dish): boolean {
  const variants = getVisibleVariants(dish);
  return Boolean(
    dish.image?.trim() ||
    dish.longDescription?.trim() ||
    dish.shortDescription?.trim() ||
    dish.accompaniment?.trim() ||
    dish.priceNote?.trim() ||
    variants.length > 0,
  );
}

/** Detecta si una categoría tiene solo ítems mínimos (ej. Bebidas solo con nombre/precio simple) */
export function isCompactCategory(items: Dish[]): boolean {
  if (!items.length) return false;
  return items.every(
    (item) =>
      !item.shortDescription?.trim() &&
      !item.image?.trim() &&
      !item.priceNote?.trim() &&
      getVisibleVariants(item).length === 0,
  );
}
