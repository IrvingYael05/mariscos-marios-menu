import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TransferInfo } from '../../models/menu.models';
import { ClipboardService } from '../../services/clipboard.service';
import { formatClabeDisplay, stripNonDigits } from '../../utils/formatters';

@Component({
  selector: 'app-transfer-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeSheet.emit()',
  },
  template: `
    @if (open() && transferInfo(); as info) {
      <div
        class="fixed inset-0 z-50 flex items-end justify-center bg-brand-espresso/60 backdrop-blur-[2px] sm:items-center sm:p-4"
        (click)="closeSheet.emit()"
      >
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="transfer-sheet-title"
          (click)="$event.stopPropagation()"
          class="animate-sheet-up w-full max-w-md rounded-t-[28px] bg-white px-5 pb-6 pt-5 shadow-2xl sm:rounded-[28px]"
        >
          <!-- Encabezado -->
          <div class="flex items-center justify-between gap-3">
            <h2
              id="transfer-sheet-title"
              class="text-[15px] font-extrabold uppercase tracking-[0.20em] text-brand-espresso"
            >
              Transferencia
            </h2>

            <button
              type="button"
              (click)="closeSheet.emit()"
              aria-label="Cerrar datos de transferencia"
              class="flex h-11 w-11 items-center justify-center text-brand-espresso transition hover:bg-brand-amber/30 active:scale-95"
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

          <!-- Lista limpia de datos bancarios (misma estructura editorial que Contacto) -->
          <dl class="mt-4 divide-y divide-brand-espresso/10 border-y border-brand-espresso/10">
            @if (info.bank) {
              <div class="py-3.5">
                <dt class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
                  Banco
                </dt>
                <dd class="mt-1 font-display text-lg font-bold text-brand-terracotta">
                  {{ info.bank }}
                </dd>
              </div>
            }

            @if (info.holder) {
              <div class="py-3.5">
                <dt class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
                  Titular
                </dt>
                <dd class="mt-1 font-display text-lg font-bold text-brand-terracotta">
                  {{ info.holder }}
                </dd>
              </div>
            }

            @if (clabeDisplay()) {
              <div class="py-3.5">
                <dt class="text-[15px] font-bold uppercase tracking-[0.20em] text-brand-espresso">
                  CLABE Interbancaria
                </dt>
                <dd
                  class="mt-1.5 break-all font-mono text-[17px] font-bold tracking-wider text-brand-terracotta"
                >
                  {{ clabeDisplay() }}
                </dd>
              </div>
            }
          </dl>

          <!-- Botón táctil principal para copiar CLABE sin espacios -->
          @if (clabeClean()) {
            <button
              type="button"
              (click)="copyClabe()"
              class="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-sm transition active:scale-[0.98]"
              [class]="copied() ? 'bg-emerald-600' : 'bg-brand-shrimp hover:bg-brand-terracotta'"
            >
              @if (copied()) {
                <svg
                  class="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.6"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
                </svg>
                <span>CLABE copiada</span>
              } @else {
                <svg
                  class="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>Copiar CLABE</span>
              }
            </button>
          }

          @if (info.referenceNote) {
            <p
              class="mt-3.5 text-center text-xs font-medium leading-relaxed text-brand-espresso/65"
            >
              {{ info.referenceNote }}
            </p>
          }
        </section>
      </div>
    }
  `,
})
export class TransferSheetComponent {
  readonly open = input<boolean>(false);
  readonly transferInfo = input<TransferInfo | undefined>();
  readonly closeSheet = output<void>();

  private readonly clipboard = inject(ClipboardService);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly copied = signal(false);
  protected readonly clabeClean = computed(() => stripNonDigits(this.transferInfo()?.clabe));
  protected readonly clabeDisplay = computed(() => formatClabeDisplay(this.transferInfo()?.clabe));

  constructor() {
    effect((onCleanup) => {
      if (!isPlatformBrowser(this.platformId)) return;
      if (this.open()) {
        document.body.style.overflow = 'hidden';
        onCleanup(() => {
          document.body.style.overflow = '';
        });
      }
    });
  }

  protected async copyClabe(): Promise<void> {
    const clean = this.clabeClean();
    if (!clean) return;
    const ok = await this.clipboard.copy(clean);
    if (ok) {
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2400);
    }
  }
}
