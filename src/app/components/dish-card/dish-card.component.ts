import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Dish } from '../../models/menu.models';
import { formatPrice, getVisibleVariants, isDishExpandable } from '../../utils/formatters';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (compact()) {
      <!-- Modo compacto para secciones simples (ej. Bebidas) -->
      <article
        class="flex min-h-[56px] items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-brand-cream/40"
      >
        <h3
          class="font-display text-[15px] font-bold leading-snug text-brand-espresso sm:text-base"
        >
          {{ dish().name }}
        </h3>

        @if (formattedPrice(); as price) {
          <span
            class="shrink-0 font-display text-base font-extrabold tabular-nums text-brand-shrimp"
          >
            {{ price }}
          </span>
        }
      </article>
    } @else {
      <!-- Modo fila editorial dentro de la hoja de categoría -->
      <article
        [attr.role]="expandable() ? 'button' : null"
        [attr.tabindex]="expandable() ? 0 : null"
        (click)="onSelect()"
        (keydown.enter)="onSelect()"
        (keydown.space)="$event.preventDefault(); onSelect()"
        class="group relative px-4 py-4 transition-colors sm:px-5 sm:py-5"
        [class.cursor-pointer]="expandable()"
        [class.hover:bg-brand-cream/45]="expandable()"
        [class.active:bg-brand-cream/80]="expandable()"
      >
        <div class="flex items-start justify-between gap-3.5">
          <div class="min-w-0 flex-1">
            <!-- Título del platillo + etiqueta sutil si existe -->
            <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3
                class="font-display text-[17px] font-bold leading-tight text-brand-espresso transition-colors group-hover:text-brand-terracotta sm:text-lg"
              >
                {{ dish().name }}
              </h3>

              @if (dish().badge) {
                <span
                  class="text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-shrimp"
                >
                  • {{ dish().badge }}
                </span>
              }
            </div>

            <!-- Nota destacada de precio (ej. Mojarra: "El precio depende del tamaño") -->
            @if (dish().priceNote) {
              <p
                class="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-brand-amber/25 px-2 py-0.5 text-[11px] font-bold text-brand-espresso"
              >
                {{ dish().priceNote }}
              </p>
            }

            <!-- Descripción de ingredientes -->
            @if (dish().shortDescription) {
              <p class="mt-1.5 text-[13px] leading-relaxed text-brand-espresso/70 sm:text-sm">
                {{ dish().shortDescription }}
              </p>
            }
          </div>

          <!-- Precio único (solo si existe y no hay variantes) -->
          @if (!hasVariants() && formattedPrice(); as price) {
            <span
              class="shrink-0 font-display text-lg font-extrabold tabular-nums text-brand-shrimp"
            >
              {{ price }}
            </span>
          }

          <!-- Miniatura futura .webp (invisible mientras image sea null) -->
          @if (dish().image; as imgSrc) {
            <div
              class="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-cream ring-1 ring-brand-espresso/10 sm:h-22 sm:w-22"
            >
              <img
                [ngSrc]="imgSrc"
                [alt]="dish().name"
                fill
                class="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
          }
        </div>

        <!-- Variantes / Tamaños -->
        @if (hasVariants()) {
          @if (isSizePillLayout()) {
            <!-- Fila editorial de tamaños (CH / MD / GR) -->
            <div class="mt-3 flex flex-wrap items-center gap-2">
              <span
                class="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-espresso/45"
              >
                Tamaños
              </span>
              @for (variant of visibleVariants(); track variant.label) {
                <div
                  class="inline-flex items-baseline gap-1.5 rounded-lg border border-brand-espresso/15 bg-brand-cream/65 px-2.5 py-1 text-xs"
                >
                  <span class="font-bold tracking-wide text-brand-espresso">
                    {{ variant.label }}
                  </span>
                  @if (formatVariantPrice(variant.price); as vPrice) {
                    <span
                      class="font-display text-sm font-extrabold tabular-nums text-brand-shrimp"
                    >
                      {{ vPrice }}
                    </span>
                  }
                </div>
              }
            </div>
          } @else {
            <!-- Sub-lista con acento lateral para preparaciones (Filetes, Camarones, etc.) -->
            <ul class="mt-3.5 space-y-2.5 border-l-2 border-brand-amber/80 pl-3.5">
              @for (variant of visibleVariants(); track variant.label) {
                <li class="flex items-baseline justify-between gap-3">
                  <div class="min-w-0">
                    <span class="text-[13px] font-bold text-brand-terracotta sm:text-sm">
                      {{ variant.label }}
                    </span>
                    @if (variant.description) {
                      <p
                        class="mt-0.5 text-xs leading-relaxed text-brand-espresso/65 sm:text-[13px]"
                      >
                        {{ variant.description }}
                      </p>
                    }
                  </div>

                  @if (formatVariantPrice(variant.price); as vPrice) {
                    <span
                      class="shrink-0 font-display text-[15px] font-extrabold tabular-nums text-brand-shrimp"
                    >
                      {{ vPrice }}
                    </span>
                  } @else if (variant.priceNote) {
                    <span class="shrink-0 text-[11px] font-semibold text-brand-terracotta">
                      {{ variant.priceNote }}
                    </span>
                  }
                </li>
              }
            </ul>
          }
        }
      </article>
    }
  `,
})
export class DishCardComponent {
  readonly dish = input.required<Dish>();
  readonly compact = input<boolean>(false);
  readonly selectDish = output<Dish>();

  protected readonly visibleVariants = computed(() => getVisibleVariants(this.dish()));
  protected readonly hasVariants = computed(() => this.visibleVariants().length > 0);
  protected readonly formattedPrice = computed(() => formatPrice(this.dish().price));
  protected readonly expandable = computed(() => !this.compact() && isDishExpandable(this.dish()));

  protected readonly isSizePillLayout = computed(() =>
    this.visibleVariants().every((v) => !v.description?.trim() && v.label.length <= 6),
  );

  protected formatVariantPrice(price?: number | null): string | null {
    return formatPrice(price);
  }

  protected onSelect(): void {
    if (this.expandable()) {
      this.selectDish.emit(this.dish());
    }
  }
}
