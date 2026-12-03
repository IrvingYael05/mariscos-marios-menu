import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { Dish } from '../../models/menu.models';
import { formatPrice, getVisibleVariants } from '../../utils/formatters';

@Component({
  selector: 'app-dish-detail-sheet',
  standalone: true,
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeSheet.emit()',
  },
  template: `
    @if (dish(); as item) {
      <div
        class="fixed inset-0 z-50 flex items-end justify-center bg-brand-espresso/60 backdrop-blur-[2px] sm:items-center sm:p-4"
        (click)="closeSheet.emit()"
      >
        <section
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="item.name"
          (click)="$event.stopPropagation()"
          class="animate-sheet-up relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] bg-white pb-6 shadow-2xl sm:rounded-[28px]"
        >
          <!-- Barra superior fija del sheet -->
          <div
            class="sticky top-0 z-10 flex items-center justify-between bg-white/95 px-5 pb-3 pt-4 backdrop-blur-sm"
          >
            <span class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
              Detalle del platillo
            </span>

            <button
              type="button"
              (click)="closeSheet.emit()"
              aria-label="Cerrar detalle"
              class="flex h-11 w-11 items-center justify-center rounded-full text-brand-espresso transition hover:bg-brand-amber/30 active:scale-95"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.3"
              >
                <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <!-- Fotografía futura .webp (solo se renderiza cuando existe) -->
          @if (item.image; as imgSrc) {
            <div class="px-5 pb-4">
              <div
                class="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-brand-cream ring-1 ring-brand-espresso/10"
              >
                <img [ngSrc]="imgSrc" [alt]="item.name" fill priority class="object-cover" />
              </div>
            </div>
          }

          <div class="px-5">
            <!-- Nombre protagonista + precio único si aplica -->
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <h2
                  class="font-display text-2xl font-extrabold leading-tight tracking-tight text-brand-espresso sm:text-[26px]"
                >
                  {{ item.name }}
                </h2>
                @if (item.badge) {
                  <p
                    class="mb-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-shrimp"
                  >
                    • {{ item.badge }}
                  </p>
                }
              </div>

              @if (!variants().length && formattedPrice(); as price) {
                <span
                  class="shrink-0 font-display text-2xl font-extrabold tabular-nums text-brand-shrimp"
                >
                  {{ price }}
                </span>
              }
            </div>

            <!-- Nota destacada de precio (ej. Mojarra) -->
            @if (item.priceNote) {
              <p
                class="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-brand-amber/25 px-2.5 py-1 text-xs font-bold text-brand-espresso"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-brand-shrimp"></span>
                {{ item.priceNote }}
              </p>
            }

            <!-- Descripción -->
            @if (item.longDescription || item.shortDescription) {
              <p class="mt-3 text-sm leading-relaxed text-brand-espresso/75">
                {{ item.longDescription || item.shortDescription }}
              </p>
            }

            <!-- Guarnición incluida -->
            @if (item.accompaniment) {
              <div
                class="mt-4 rounded-xl bg-brand-terracotta/[0.06] px-4 py-3 text-xs font-semibold leading-relaxed text-brand-espresso/85"
              >
                {{ item.accompaniment }}
              </div>
            }

            <!-- Opciones / Variantes en lista editorial limpia -->
            @if (variants().length) {
              <div class="mt-6">
                <p
                  class="mb-2 text-[13px] font-bold uppercase tracking-[0.20em] text-brand-espresso"
                >
                  Opciones
                </p>

                <ul class="divide-y divide-brand-espresso/10 border-y border-brand-espresso/10">
                  @for (variant of variants(); track variant.label) {
                    <li class="flex items-baseline justify-between gap-3 py-3">
                      <div class="min-w-0">
                        <p class="font-display text-base font-bold text-brand-terracotta">
                          {{ variant.label }}
                        </p>
                        @if (variant.description) {
                          <p
                            class="mt-0.5 text-xs leading-relaxed text-brand-espresso/70 sm:text-[13px]"
                          >
                            {{ variant.description }}
                          </p>
                        }
                      </div>

                      @if (formatVariantPrice(variant.price); as vPrice) {
                        <span
                          class="shrink-0 font-display text-base font-extrabold tabular-nums text-brand-shrimp"
                        >
                          {{ vPrice }}
                        </span>
                      } @else if (variant.priceNote) {
                        <span class="shrink-0 text-xs font-semibold text-brand-terracotta">
                          {{ variant.priceNote }}
                        </span>
                      }
                    </li>
                  }
                </ul>
              </div>
            }

            <!-- Botón de cierre amplio para el pulgar -->
            <button
              type="button"
              (click)="closeSheet.emit()"
              class="mt-6 flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-brand-espresso px-4 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-cream transition hover:bg-brand-terracotta active:scale-[0.99]"
            >
              Volver al menú
            </button>
          </div>
        </section>
      </div>
    }
  `,
})
export class DishDetailSheetComponent {
  readonly dish = input<Dish | null>(null);
  readonly closeSheet = output<void>();

  private readonly platformId = inject(PLATFORM_ID);

  protected readonly variants = computed(() => {
    const item = this.dish();
    return item ? getVisibleVariants(item) : [];
  });

  protected readonly formattedPrice = computed(() => formatPrice(this.dish()?.price));

  constructor() {
    effect((onCleanup) => {
      if (!isPlatformBrowser(this.platformId)) return;
      if (this.dish()) {
        document.body.style.overflow = 'hidden';
        onCleanup(() => {
          document.body.style.overflow = '';
        });
      }
    });
  }

  protected formatVariantPrice(price?: number | null): string | null {
    return formatPrice(price);
  }
}
