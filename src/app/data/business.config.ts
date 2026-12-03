import { BusinessConfig } from '../models/menu.models';

/**
 * CONFIGURACIÓN DEL NEGOCIO — MARISCOS MARIO'S
 * --------------------------------------------
 * Cualquier campo que dejes vacío ("") o undefined se ocultará
 * automáticamente de la interfaz sin dejar espacios rotos.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  name: "Mariscos Mario's",
  tagline: 'Sabor fresco cada domingo',
  logoHorizontalPath: 'images/logo-horizontal.png',
  logoIconPath: 'images/logo-shrimp-icon.png',
  logoHorizontalNegativoPath: 'images/logo-horizontal-negativo.png',
  logoIconNegativoPath: 'images/logo-shrimp-icon-negativo.png',

  seafoodList: ['Camarón', 'Pulpo/Calamar', 'Lonja', 'Surimi', 'Caracol', 'Ostión'],

  scheduleText: 'Domingos de 9:00 am a 4:00 pm',
  scheduleRule: {
    dayOfWeek: 0, // Domingo
    openHour: 9, // 9:00 am
    closeHour: 16, // 4:00 pm
  },

  phoneDisplay: '442 270 0316',
  phoneRaw: '4422700316',

  // Rellena cuando tengas el enlace oficial; mientras esté vacío el botón se oculta
  facebookUrl: 'https://www.facebook.com/mariscos.mario.s.2025',
  facebookLabel: "Mariscos Mario's en Facebook",

  // Rellena con la dirección y enlaces de Google Maps (gratuito, sin API Key)
  addressText: 'Cultura Zapoteca 13, 76127 El Salitre, Qro.',
  mapsDirectUrl: 'https://maps.app.goo.gl/crPwi8o29vrEjKKU8',
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1469.137579821893!2d-100.42439076470258!3d20.664273271967975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d35bc394f55203%3A0xe2d57f76f8b5072a!2sMariscos%20Mario's!5e0!3m2!1ses-419!2smx!4v1796282941948!5m2!1ses-419!2smx",

  // Rellena para activar automáticamente el botón y Bottom Sheet de Transferencias
  transferInfo: {
    bank: 'Mercado Pago',
    holder: 'Mario Serrano Moran',
    clabe: '722969011316318687',
    referenceNote: 'Muestra tu comprobante al mesero al finalizar.',
  },
};
