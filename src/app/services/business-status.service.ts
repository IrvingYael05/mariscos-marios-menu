import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BUSINESS_CONFIG } from '../data/business.config';

export interface OpenStatus {
  isOpen: boolean;
  badgeText: string;
  detailText: string;
}

@Injectable({ providedIn: 'root' })
export class BusinessStatusService {
  private readonly platformId = inject(PLATFORM_ID);

  // Estado inicial neutro para Prerendering/SSG (evita desajustes de hidratación)
  readonly status = signal<OpenStatus | null>(null);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.updateStatus();
        // Reevalúa cada minuto por si el cliente deja el menú abierto
        window.setInterval(() => this.updateStatus(), 60_000);
      });
    }
  }

  private updateStatus(): void {
    const rule = BUSINESS_CONFIG.scheduleRule;
    if (!rule) {
      this.status.set(null);
      return;
    }

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const currentDecimal = hour + minutes / 60;

    const formatHour = (h: number): string => {
      const period = h >= 12 ? 'pm' : 'am';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${h12}:00 ${period}`;
    };

    if (day === rule.dayOfWeek) {
      if (currentDecimal >= rule.openHour && currentDecimal < rule.closeHour) {
        this.status.set({
          isOpen: true,
          badgeText: 'Abierto ahora',
          detailText: `Cerramos hoy a las ${formatHour(rule.closeHour)}`,
        });
        return;
      }

      if (currentDecimal < rule.openHour) {
        this.status.set({
          isOpen: false,
          badgeText: `Abrimos hoy ${formatHour(rule.openHour)}`,
          detailText: BUSINESS_CONFIG.scheduleText,
        });
        return;
      }
    }

    this.status.set({
      isOpen: false,
      badgeText: `Abrimos domingo ${formatHour(rule.openHour)}`,
      detailText: BUSINESS_CONFIG.scheduleText,
    });
  }
}
