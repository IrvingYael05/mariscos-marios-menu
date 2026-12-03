// src/app/components/category-nav/category-nav.component.ts
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  input,
  output,
  viewChild,
  viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MenuCategory } from '../../models/menu.models';

@Component({
  selector: 'app-category-nav',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Secciones del menú"
      class="sticky top-0 z-30 border-b border-brand-espresso/12 bg-brand-cream/95 backdrop-blur-md"
    >
      <div class="mx-auto max-w-4xl">
        <div
          #scrollContainer
          class="no-scrollbar flex items-center gap-6 overflow-x-auto px-4 sm:px-6"
        >
          @for (cat of categories(); track cat.id) {
            <button
              #navPill
              type="button"
              [attr.data-category-id]="cat.id"
              [attr.aria-current]="activeCategoryId() === cat.id ? 'true' : null"
              (click)="selectCategory.emit(cat.id)"
              class="relative min-h-[48px] shrink-0 py-3 font-display text-[15px] font-bold tracking-tight transition-colors active:opacity-75 sm:text-base"
              [class]="
                activeCategoryId() === cat.id
                  ? 'text-brand-terracotta'
                  : 'text-brand-terracotta/45 hover:text-brand-terracotta'
              "
            >
              <span>{{ cat.navLabel || cat.title }}</span>
              <!-- Indicador inferior activo -->
              <span
                class="absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-all duration-200"
                [class]="
                  activeCategoryId() === cat.id
                    ? 'scale-x-100 bg-brand-shrimp opacity-100'
                    : 'scale-x-50 bg-transparent opacity-0'
                "
              ></span>
            </button>
          }
        </div>
      </div>
    </nav>
  `,
})
export class CategoryNavComponent {
  readonly categories = input.required<MenuCategory[]>();
  readonly activeCategoryId = input.required<string>();
  readonly selectCategory = output<string>();

  private readonly platformId = inject(PLATFORM_ID);
  private readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  private readonly pills = viewChildren<ElementRef<HTMLButtonElement>>('navPill');

  constructor() {
    effect(() => {
      const activeId = this.activeCategoryId();
      if (!isPlatformBrowser(this.platformId)) return;

      const container = this.scrollContainer()?.nativeElement;
      if (!container) return;

      const target = this.pills().find(
        (el) => el.nativeElement.getAttribute('data-category-id') === activeId,
      )?.nativeElement;

      if (!target) return;

      // Calcula solo el desplazamiento horizontal para centrar la pestaña activa
      // sin afectar nunca el scroll vertical de la página
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const delta =
        targetRect.left - containerRect.left - containerRect.width / 2 + targetRect.width / 2;

      container.scrollTo({
        left: Math.max(0, container.scrollLeft + delta),
        behavior: 'smooth',
      });
    });
  }
}
