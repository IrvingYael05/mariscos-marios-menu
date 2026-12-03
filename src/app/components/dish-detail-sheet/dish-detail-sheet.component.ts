import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Dish, PriceOption } from '../../models/menu.models';
import { formatPrice, getVisibleVariants } from '../../utils/formatters';

interface PhotoSlide {
  id: string;
  label: string;
  src: string;
}

@Component({
  selector: 'app-dish-detail-sheet',
  standalone: true,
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

          <!-- Galería integrada: foto + pestañas editoriales como el menú principal -->
          @if (activeSlide(); as slide) {
            <div class="px-5 pb-4">
              <div
                class="overflow-hidden rounded-2xl bg-brand-cream/60 ring-1 ring-brand-espresso/10"
              >
                <div class="relative aspect-[16/10] w-full overflow-hidden bg-brand-cream">
                  <img
                    [src]="slide.src"
                    [alt]="item.name + ' - ' + slide.label"
                    decoding="async"
                    class="h-full w-full object-cover transition-opacity duration-200"
                  />
                  <!-- Solo muestra etiqueta sobre la foto si hay 1 sola foto y es de una variante -->
                  @if (photoSlides().length === 1 && slide.id !== '__general__') {
                    <span
                      class="absolute bottom-2.5 left-2.5 rounded-lg bg-brand-espresso/80 px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-cream backdrop-blur-xs"
                    >
                      {{ slide.label }}
                    </span>
                  }
                </div>

                <!-- Pestañas editoriales integradas al pie de la imagen -->
                @if (photoSlides().length > 1) {
                  <div
                    role="tablist"
                    aria-label="Fotografías por opción"
                    class="no-scrollbar flex items-center gap-5 overflow-x-auto border-t border-brand-espresso/10 bg-brand-cream/80 px-4"
                  >
                    @for (photo of photoSlides(); track photo.id) {
                      @let isCurrent = slide.id === photo.id;
                      <button
                        type="button"
                        role="tab"
                        [attr.aria-selected]="isCurrent"
                        (click)="selectSlide(photo.id)"
                        class="relative min-h-[44px] shrink-0 py-2.5 font-display text-sm font-bold tracking-tight transition-colors active:opacity-75"
                        [class]="
                          isCurrent
                            ? 'text-brand-espresso'
                            : 'text-brand-espresso/45 hover:text-brand-terracotta'
                        "
                      >
                        <span>{{ photo.label }}</span>
                        <span
                          class="absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-all duration-200"
                          [class]="
                            isCurrent
                              ? 'scale-x-100 bg-brand-shrimp opacity-100'
                              : 'scale-x-50 bg-transparent opacity-0'
                          "
                        ></span>
                      </button>
                    }
                  </div>
                }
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
                    - {{ item.badge }}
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
                <div class="mb-2 flex items-baseline justify-between gap-2">
                  <p class="text-[13px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
                    Opciones
                  </p>
                </div>

                <ul class="divide-y divide-brand-espresso/10 border-y border-brand-espresso/10">
                  @for (variant of variants(); track variant.label) {
                    @let hasOwnPhoto = !!variant.image?.trim();
                    @let isSelected = hasOwnPhoto && activeSlide()?.id === variant.label;
                    <li class="py-1">
                      <button
                        type="button"
                        [disabled]="!hasOwnPhoto"
                        (click)="selectVariant(variant)"
                        class="flex w-full items-baseline justify-between gap-3 rounded-xl py-2.5 text-left transition-colors"
                        [class]="
                          hasOwnPhoto
                            ? isSelected
                              ? 'bg-brand-cream/85 px-3'
                              : 'cursor-pointer px-3 hover:bg-brand-cream/45'
                            : 'cursor-default px-0'
                        "
                      >
                        <div class="min-w-0">
                          <p
                            class="inline-flex items-center gap-1.5 font-display text-base font-bold"
                            [class]="isSelected ? 'text-brand-shrimp' : 'text-brand-terracotta'"
                          >
                            <span>{{ variant.label }}</span>
                            @if (hasOwnPhoto) {
                              <svg
                                aria-hidden="true"
                                class="h-3.5 w-3.5 shrink-0"
                                [class]="
                                  isSelected ? 'text-brand-shrimp' : 'text-brand-espresso/40'
                                "
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                              >
                                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                                <circle cx="8.5" cy="10" r="1.5" />
                                <path
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                  d="m21 15-4.5-4.5L7 19"
                                />
                              </svg>
                            }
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
                      </button>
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
  readonly initialVariantLabel = input<string | undefined>(undefined);
  readonly closeSheet = output<void>();

  private readonly platformId = inject(PLATFORM_ID);

  protected readonly variants = computed(() => {
    const item = this.dish();
    return item ? getVisibleVariants(item) : [];
  });

  // Lista ordenada de fotos disponibles: General (si existe) + cada variante que tenga foto
  protected readonly photoSlides = computed<PhotoSlide[]>(() => {
    const item = this.dish();
    if (!item) return [];

    const slides: PhotoSlide[] = [];
    const main = item.image?.trim();
    if (main) {
      slides.push({ id: '__general__', label: 'General', src: main });
    }

    for (const variant of this.variants()) {
      const src = variant.image?.trim();
      if (src) {
        slides.push({ id: variant.label, label: variant.label, src });
      }
    }

    return slides;
  });

  // Se reinicia automáticamente al abrir un platillo nuevo o tocar una variante desde la tarjeta
  protected readonly activePhotoId = linkedSignal<string | null>(() => {
    const slides = this.photoSlides();
    if (!slides.length) return null;

    const initial = this.initialVariantLabel();
    if (initial && slides.some((s) => s.id === initial)) {
      return initial;
    }

    return slides[0].id;
  });

  protected readonly activeSlide = computed<PhotoSlide | null>(() => {
    const slides = this.photoSlides();
    if (!slides.length) return null;

    const currentId = this.activePhotoId();
    return slides.find((s) => s.id === currentId) ?? slides[0];
  });

  protected readonly hasVariantPhotos = computed(() =>
    this.variants().some((v) => Boolean(v.image?.trim())),
  );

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

  protected selectSlide(id: string): void {
    this.activePhotoId.set(id);
  }

  protected selectVariant(variant: PriceOption): void {
    if (!variant.image?.trim()) return;
    this.activePhotoId.set(variant.label);
  }

  protected formatVariantPrice(price?: number | null): string | null {
    return formatPrice(price);
  }
}
