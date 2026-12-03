import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BusinessConfig } from '../../models/menu.models';
import { BusinessStatusService } from '../../services/business-status.service';
import { ClipboardService } from '../../services/clipboard.service';
import { hasTransferData, stripNonDigits } from '../../utils/formatters';

@Component({
  selector: 'app-contact-location',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="ubicacion-contacto"
      aria-labelledby="contact-section-title"
      class="scroll-mt-16 rounded-t-[28px] bg-white pb-10 pt-8 shadow-[0_-6px_24px_rgba(53,20,5,0.06)] ring-1 ring-brand-espresso/8"
    >
      <div class="mx-auto max-w-4xl px-4 sm:px-6">
        <!-- Título de bloque externo -->
        <header class="mb-6">
          <h2
            id="contact-section-title"
            class="text-[15px] font-extrabold uppercase tracking-[0.20em] text-brand-espresso"
          >
            Contacto y Ubicación
          </h2>
        </header>

        <!-- Layout adaptable: 2 columnas solo si existe mapa/dirección -->
        <div
          class="grid gap-8"
          [class]="hasLocationBlock() ? 'md:grid-cols-2 md:items-start' : 'max-w-xl'"
        >
          <!-- Columna 1: Lista unificada (Horario, Teléfono, Transferencia, Facebook) -->
          <div class="divide-y divide-brand-espresso/10 border-y border-brand-espresso/10">
            <!-- 1. Horario (informativo, alineado a la misma grilla de íconos) -->
            <div class="flex min-h-[72px] items-center gap-3.5 py-4">
              <span
                aria-hidden="true"
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.1"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path stroke-linecap="round" d="M12 7v5l3 2" />
                </svg>
              </span>

              <div class="min-w-0 flex-1">
                <p class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
                  Horario
                </p>
                <p class="mt-0.5 text-[15px] font-bold leading-snug text-brand-terracotta">
                  {{ config().scheduleText }}
                </p>
                @if (statusService.status(); as st) {
                  <p
                    class="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold"
                    [class]="st.isOpen ? 'text-emerald-700' : 'text-brand-espresso/60'"
                  >
                    <span
                      class="h-2 w-2 rounded-full"
                      [class]="st.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-brand-amber'"
                    ></span>
                    <span>{{ st.badgeText }}</span>
                  </p>
                }
              </div>
            </div>

            <!-- 2. Teléfono (tocar llama directo + botón compacto para copiar) -->
            @if (cleanPhone()) {
              <div class="flex min-h-[72px] items-center justify-between gap-2 py-3.5">
                <a
                  [href]="'tel:' + cleanPhone()"
                  [attr.aria-label]="'Llamar al ' + (config().phoneDisplay || config().phoneRaw)"
                  class="group flex min-h-[48px] min-w-0 flex-1 items-center gap-3.5 rounded-xl py-1 transition-colors hover:opacity-90 active:opacity-75"
                >
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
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
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"
                      />
                    </svg>
                  </span>

                  <div class="min-w-0">
                    <p
                      class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso"
                    >
                      Teléfono
                    </p>
                    <p
                      class="mt-0.5 truncate text-[15px] font-bold tabular-nums text-brand-terracotta"
                    >
                      {{ config().phoneDisplay || config().phoneRaw }}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  (click)="copyPhone()"
                  aria-label="Copiar número telefónico"
                  class="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition active:scale-95"
                  [class]="
                    phoneCopied()
                      ? 'border-emerald-600/30 bg-emerald-50 text-emerald-700'
                      : 'border-brand-espresso/12 bg-brand-cream/65 text-brand-espresso hover:border-brand-shrimp/40 hover:bg-brand-cream'
                  "
                >
                  @if (phoneCopied()) {
                    <svg
                      class="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.5"
                    >
                      <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                    <span>Copiado</span>
                  } @else {
                    <svg
                      class="h-4 w-4 shrink-0 text-brand-terracotta"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.1"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>Copiar</span>
                  }
                </button>
              </div>
            }

            <!-- 3. Transferencia / CLABE -->
            @if (canShowTransfer()) {
              <button
                type="button"
                (click)="openTransfer.emit()"
                class="group flex min-h-[72px] w-full items-center justify-between gap-3 py-4 text-left transition-colors hover:bg-brand-cream/40 active:bg-brand-cream/70"
              >
                <div class="flex min-w-0 items-center gap-3.5">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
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
                  <div class="min-w-0">
                    <p
                      class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso"
                    >
                      Transferencia
                    </p>
                    <p class="mt-0.5 truncate text-[15px] font-bold text-brand-terracotta">
                      Ver banco y copiar CLABE
                    </p>
                  </div>
                </div>
                <svg
                  class="h-5 w-5 shrink-0 text-brand-espresso/35 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-shrimp"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m9 6 6 6-6 6" />
                </svg>
              </button>
            }

            <!-- 4. Facebook -->
            @if (config().facebookUrl) {
              <a
                [href]="config().facebookUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex min-h-[72px] w-full items-center justify-between gap-3 py-4 text-left transition-colors hover:bg-brand-cream/40 active:bg-brand-cream/70"
              >
                <div class="flex min-w-0 items-center gap-3.5">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-shrimp text-white shadow-xs transition-transform group-active:scale-95"
                  >
                    <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z"
                      />
                    </svg>
                  </span>
                  <div class="min-w-0">
                    <p
                      class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso"
                    >
                      Facebook
                    </p>
                    <p class="mt-0.5 truncate text-[15px] font-bold text-brand-terracotta">
                      {{ config().facebookLabel || 'Visitar página oficial' }}
                    </p>
                  </div>
                </div>
                <svg
                  class="h-5 w-5 shrink-0 text-brand-espresso/35 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-shrimp"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M9 7h8v8" />
                </svg>
              </a>
            }
          </div>

          <!-- Columna 2: Dirección + Google Maps -->
          @if (hasLocationBlock()) {
            <div class="flex flex-col gap-3.5">
              @if (config().addressText) {
                <div>
                  <p
                    class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso"
                  >
                    Dirección
                  </p>
                  <p class="mt-1.5 text-sm font-medium leading-relaxed text-brand-terracotta">
                    {{ config().addressText }}
                  </p>
                </div>
              }

              @if (safeMapUrl() || config().mapsDirectUrl) {
                <div
                  class="overflow-hidden rounded-2xl border border-brand-espresso/12 bg-brand-cream/40"
                >
                  @if (safeMapUrl(); as mapUrl) {
                    <iframe
                      [src]="mapUrl"
                      title="Ubicación de Mariscos Mario's en Google Maps"
                      loading="lazy"
                      referrerpolicy="no-referrer-when-downgrade"
                      class="block h-56 w-full border-0 sm:h-64"
                    ></iframe>
                  }

                  @if (config().mapsDirectUrl) {
                    <a
                      [href]="config().mapsDirectUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="group flex min-h-[54px] w-full items-center justify-between gap-3 border-t border-brand-espresso/10 bg-brand-espresso px-4 py-3 text-brand-cream transition-colors hover:bg-brand-terracotta active:opacity-95"
                    >
                      <span
                        class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em]"
                      >
                        <span
                          class="flex h-7 w-7 items-center justify-center rounded-full bg-brand-shrimp text-white"
                        >
                          <svg
                            class="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.2"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                            />
                            <circle cx="12" cy="11" r="2.2" />
                          </svg>
                        </span>
                        Cómo llegar en Google Maps
                      </span>
                      <svg
                        class="h-4 w-4 shrink-0 text-brand-amber transition-transform group-hover:translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M7 17 17 7M9 7h8v8"
                        />
                      </svg>
                    </a>
                  }
                </div>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactLocationComponent {
  readonly config = input.required<BusinessConfig>();
  readonly openTransfer = output<void>();

  protected readonly statusService = inject(BusinessStatusService);
  private readonly clipboard = inject(ClipboardService);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly phoneCopied = signal(false);

  protected readonly cleanPhone = computed(() =>
    stripNonDigits(this.config().phoneRaw || this.config().phoneDisplay),
  );

  protected readonly canShowTransfer = computed(() => hasTransferData(this.config().transferInfo));

  protected readonly safeMapUrl = computed<SafeResourceUrl | null>(() => {
    const raw = this.config().mapsEmbedUrl?.trim();
    if (!raw || !/^https:\/\/(www\.google\.com\/maps\/embed|maps\.google\.com\/)/i.test(raw)) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(raw);
  });

  protected readonly hasLocationBlock = computed(() =>
    Boolean(
      this.config().addressText?.trim() || this.safeMapUrl() || this.config().mapsDirectUrl?.trim(),
    ),
  );

  protected async copyPhone(): Promise<void> {
    const digits = this.cleanPhone();
    if (!digits) return;
    const ok = await this.clipboard.copy(digits);
    if (ok) {
      this.phoneCopied.set(true);
      window.setTimeout(() => this.phoneCopied.set(false), 2200);
    }
  }
}
