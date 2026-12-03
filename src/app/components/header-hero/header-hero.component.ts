import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { BusinessConfig } from '../../models/menu.models';
import { BusinessStatusService } from '../../services/business-status.service';
import { hasTransferData, stripNonDigits } from '../../utils/formatters';

@Component({
  selector: 'app-header-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="relative overflow-hidden bg-brand-espresso text-brand-cream">
      <!-- Brillo cálido ambiental muy sutil -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-shrimp/20 blur-3xl"
      ></div>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-16 bottom-8 h-44 w-44 rounded-full bg-brand-amber/10 blur-3xl"
      ></div>

      <div class="relative mx-auto max-w-4xl px-4 pt-4 sm:px-6 sm:pt-6">
        <!-- Barra superior discreta: horario + estado en vivo -->
        <div
          class="flex items-center justify-between gap-3 border-b border-brand-cream/10 pb-3 text-[11px] font-medium text-brand-cream/70 sm:text-xs"
        >
          <span class="truncate">{{ config().scheduleText }}</span>

          @if (statusService.status(); as st) {
            <span
              class="inline-flex shrink-0 items-center gap-1.5 font-bold"
              [class]="st.isOpen ? 'text-emerald-300' : 'text-brand-amber'"
            >
              <span
                class="h-2 w-2 rounded-full"
                [class]="st.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-brand-amber'"
              ></span>
              {{ st.badgeText }}
            </span>
          }
        </div>

        <!-- Identidad protagonista: Camarón negativo grande + tipografía de marca -->
        <div class="flex items-center gap-4 py-6 sm:gap-6 sm:py-7">
          @if (shrimpLogoSrc() && !logoFailed()) {
            <img
              [src]="shrimpLogoSrc()"
              [alt]="config().name"
              width="112"
              height="112"
              class="h-30 w-30 shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] sm:h-24 sm:w-24"
              (error)="logoFailed.set(true)"
            />
          }

          <div class="min-w-0">
            <p
              class="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-cream sm:text-xs"
            >
              Mariscos
            </p>
            <h1
              class="font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-brand-cream sm:text-5xl"
            >
              MARIO'S
            </h1>
            @if (config().tagline) {
              <p class="mt-2 text-xs font-medium text-brand-cream/75 sm:text-sm">
                {{ config().tagline }}
              </p>
            }
          </div>
        </div>
      </div>

      <!-- Dock integrado de utilidades (reemplaza las píldoras flotantes) -->
      @if (hasAnyAction()) {
        <div class="relative border-t border-brand-cream/12 bg-black/15">
          <div
            class="mx-auto grid max-w-4xl grid-flow-col auto-cols-fr divide-x divide-brand-cream/12"
          >
            @if (cleanPhone()) {
              <a
                [href]="'tel:' + cleanPhone()"
                class="group flex min-h-[64px] flex-col items-center justify-center gap-1.5 px-2 py-3 text-center transition-colors hover:bg-brand-cream/[0.06] active:bg-brand-cream/12 sm:flex-row sm:gap-2.5"
              >
                <span
                  class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
                >
                  <svg
                    class="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.3"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"
                    />
                  </svg>
                </span>
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cream">
                  Llamar
                </span>
              </a>
            }

            @if (canShowTransfer()) {
              <button
                type="button"
                (click)="openTransfer.emit()"
                class="group flex min-h-[64px] flex-col items-center justify-center gap-1.5 px-2 py-3 text-center transition-colors hover:bg-brand-cream/[0.06] active:bg-brand-cream/12 sm:flex-row sm:gap-2.5"
              >
                <span
                  class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
                >
                  <svg
                    class="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2.5" />
                    <path d="M2 10h20" />
                  </svg>
                </span>
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cream/90">
                  CLABE
                </span>
              </button>
            }

            @if (config().mapsDirectUrl || config().mapsEmbedUrl) {
              <a
                href="#ubicacion-contacto"
                class="group flex min-h-[64px] flex-col items-center justify-center gap-1.5 px-2 py-3 text-center transition-colors hover:bg-brand-cream/[0.06] active:bg-brand-cream/12 sm:flex-row sm:gap-2.5"
              >
                <span
                  class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
                >
                  <svg
                    class="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                    />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                </span>
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cream/90">
                  Mapa
                </span>
              </a>
            }

            @if (config().facebookUrl) {
              <a
                [href]="config().facebookUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex min-h-[64px] flex-col items-center justify-center gap-1.5 px-2 py-3 text-center transition-colors hover:bg-brand-cream/[0.06] active:bg-brand-cream/12 sm:flex-row sm:gap-2.5"
              >
                <span
                  class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
                >
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z"
                    />
                  </svg>
                </span>
                <span class="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-cream/90">
                  Facebook
                </span>
              </a>
            }
          </div>
        </div>
      }

      <!-- Transición física: aquí nace la hoja de "La Carta" -->
      <div class="rounded-t-[28px] bg-brand-cream pt-4">
        <div class="mx-auto flex max-w-4xl items-center justify-between px-4 sm:px-6">
          <span class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
            Menú
          </span>
        </div>
      </div>
    </header>
  `,
})
export class HeaderHeroComponent {
  readonly config = input.required<BusinessConfig>();
  readonly openTransfer = output<void>();

  protected readonly statusService = inject(BusinessStatusService);
  protected readonly logoFailed = signal(false);

  protected shrimpLogoSrc(): string | undefined {
    return this.config().logoIconNegativoPath || this.config().logoIconPath;
  }

  protected cleanPhone(): string {
    return stripNonDigits(this.config().phoneRaw || this.config().phoneDisplay);
  }

  protected canShowTransfer(): boolean {
    return hasTransferData(this.config().transferInfo);
  }

  protected hasAnyAction(): boolean {
    return Boolean(
      this.cleanPhone() ||
      this.canShowTransfer() ||
      this.config().mapsDirectUrl ||
      this.config().mapsEmbedUrl ||
      this.config().facebookUrl,
    );
  }
}
