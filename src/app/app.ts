import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BUSINESS_CONFIG } from './data/business.config';
import { MENU_CATEGORIES } from './data/menu.data';
import { Dish, MenuCategory } from './models/menu.models';
import { isCompactCategory } from './utils/formatters';
import { HeaderHeroComponent } from './components/header-hero/header-hero.component';
import { CategoryNavComponent } from './components/category-nav/category-nav.component';
import { DishCardComponent, DishSelection } from './components/dish-card/dish-card.component';
import { DishDetailSheetComponent } from './components/dish-detail-sheet/dish-detail-sheet.component';
import { TransferSheetComponent } from './components/transfer-sheet/transfer-sheet.component';
import { ContactLocationComponent } from './components/contact-location/contact-location.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderHeroComponent,
    CategoryNavComponent,
    DishCardComponent,
    DishDetailSheetComponent,
    TransferSheetComponent,
    ContactLocationComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-dvh flex flex-col bg-brand-cream text-brand-espresso">
      <!-- Encabezado de marca y acciones rápidas -->
      <app-header-hero [config]="businessConfig" (openTransfer)="transferOpen.set(true)" />

      <!-- Navegación sticky por categorías -->
      <app-category-nav
        [categories]="visibleCategories()"
        [activeCategoryId]="activeCategoryId()"
        (selectCategory)="scrollToCategory($event)"
      />

      <!-- Contenido principal del menú -->
      <main class="mx-auto w-full max-w-4xl flex-1 px-4 pb-10 pt-5 sm:px-6">
        <!-- Cintillo editorial de mariscos (sin parecer botones clickeables) -->
        <!-- Cintillo de mariscos: sin líneas de borde y centrado -->
        @if (businessConfig.seafoodList?.length) {
          <section
            aria-label="Nuestros mariscos"
            class="mb-8 rounded-2xl bg-brand-terracotta/[0.06] px-5 py-4 text-center"
          >
            <h2 class="text-[13px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
              Nuestros Mariscos
            </h2>
            <p
              class="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13px] font-semibold leading-relaxed text-brand-terracotta sm:text-sm"
            >
              @for (seafood of businessConfig.seafoodList; track seafood; let last = $last) {
                <span>{{ seafood }}</span>
                @if (!last) {
                  <span aria-hidden="true" class="text-brand-shrimp">•</span>
                }
              }
            </p>
          </section>
        }

        <!-- Secciones del menú -->
        <div class="space-y-10">
          @for (category of visibleCategories(); track category.id; let idx = $index) {
            <section
              #categorySection
              [id]="category.id"
              [attr.data-section-id]="category.id"
              class="scroll-mt-16"
            >
              <!-- Encabezado editorial de sección (vive sobre el crema) -->
              <header class="mb-3.5 flex items-baseline justify-between gap-3">
                <div class="flex items-baseline gap-2.5">
                  <span class="font-display text-sm font-extrabold tabular-nums text-brand-shrimp">
                    0{{ idx + 1 }}
                  </span>
                  <h2
                    class="font-display text-2xl font-extrabold tracking-tight text-brand-espresso sm:text-3xl"
                  >
                    {{ category.title }}
                  </h2>
                </div>
                <span class="text-[11px] font-semibold text-brand-espresso/45">
                  {{ category.items.length }}
                  {{ category.items.length === 1 ? 'opción' : 'opciones' }}
                </span>
              </header>

              <!-- Nota de guarniciones (si la sección tiene) -->
              @if (category.subtitleNote) {
                <p
                  class="mb-3.5 rounded-xl bg-brand-terracotta/[0.06] px-4 py-3 text-xs font-semibold leading-relaxed text-brand-espresso/85"
                >
                  {{ category.subtitleNote }}
                </p>
              }

              <!-- Hoja blanca unificada por categoría -->
              <div
                class="overflow-hidden rounded-2xl bg-white shadow-[0_2px_14px_rgba(53,20,5,0.05)] ring-1 ring-brand-espresso/10"
              >
                @if (isCompact(category.items)) {
                  <!-- Bebidas: cuadrícula limpia con divisores internos -->
                  <div
                    class="grid grid-cols-1 divide-y divide-brand-espresso/10 sm:grid-cols-2 sm:divide-y-0"
                  >
                    @for (dish of category.items; track dish.id) {
                      <div class="sm:border-b sm:border-brand-espresso/10 sm:odd:border-r">
                        <app-dish-card [dish]="dish" [compact]="true" />
                      </div>
                    }
                  </div>
                } @else {
                  <!-- Platillos: lista editorial con divisores finos -->
                  <div class="divide-y divide-brand-espresso/10">
                    @for (dish of category.items; track dish.id) {
                      <app-dish-card [dish]="dish" (selectDish)="selectedDish.set($event)" />
                    }
                  </div>
                }
              </div>
            </section>
          }
        </div>
      </main>

      <!-- Horario, contacto, transferencia y mapa -->
      <app-contact-location [config]="businessConfig" (openTransfer)="transferOpen.set(true)" />

      <!-- Pie de página limpio -->
      <footer
        class="border-t border-brand-espresso/10 bg-brand-espresso px-4 py-6 text-center text-xs text-brand-cream/80"
      >
        <p class="font-extrabold tracking-wide text-brand-cream">{{ businessConfig.name }}</p>
        <p class="mt-1">{{ businessConfig.scheduleText }}</p>
      </footer>

      <!-- Bottom Sheet de detalle de platillo -->
      <app-dish-detail-sheet
        [dish]="selectedDish()?.dish ?? null"
        [initialVariantLabel]="selectedDish()?.variantLabel"
        (closeSheet)="selectedDish.set(null)"
      />
      <!-- Bottom Sheet de transferencias -->
      <app-transfer-sheet
        [open]="transferOpen()"
        [transferInfo]="businessConfig.transferInfo"
        (closeSheet)="transferOpen.set(false)"
      />
    </div>
  `,
})
export class App {
  protected readonly businessConfig = BUSINESS_CONFIG;
  protected readonly selectedDish = signal<DishSelection | null>(null);
  protected readonly transferOpen = signal(false);

  // Filtra platillos con available === false y categorías vacías automáticamente
  protected readonly visibleCategories = computed<MenuCategory[]>(() =>
    MENU_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter((item) => item.available !== false),
    })).filter((category) => category.items.length > 0),
  );

  protected readonly activeCategoryId = signal<string>(MENU_CATEGORIES[0]?.id ?? 'barra-fria');

  private readonly platformId = inject(PLATFORM_ID);
  private readonly sectionElements = viewChildren<ElementRef<HTMLElement>>('categorySection');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => this.initScrollSpy());
    }
  }

  protected isCompact(items: Dish[]): boolean {
    return isCompactCategory(items);
  }

  protected scrollToCategory(categoryId: string): void {
    this.activeCategoryId.set(categoryId);
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(categoryId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private initScrollSpy(): void {
    const sections = this.sectionElements();
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        const topSection = visible[0]?.target.getAttribute('data-section-id');
        if (topSection) {
          this.activeCategoryId.set(topSection);
        }
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0.01,
      },
    );

    sections.forEach((ref) => observer.observe(ref.nativeElement));
  }
}
