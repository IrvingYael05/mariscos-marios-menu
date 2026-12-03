import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClipboardService {
  /**
   * Copia texto al portapapeles con fallback seguro para navegadores
   * móviles embebidos (ej. lector QR nativo o webview de Facebook/Instagram).
   */
  async copy(text: string): Promise<boolean> {
    const clean = text.trim();
    if (!clean) return false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(clean);
        return true;
      } catch {
        // Continúa al fallback si el contexto no permite Clipboard API
      }
    }

    return this.fallbackCopy(clean);
  }

  private fallbackCopy(text: string): boolean {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';

    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }
    return copied;
  }
}
