import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
export type StatTone = 'blue' | 'green' | 'purple' | 'orange';

const TONES: Record<StatTone, { icon: string; bar: string }> = {
  blue: { icon: 'bg-blue-100 text-blue-600', bar: 'bg-blue-500' },
  green: { icon: 'bg-emerald-100 text-emerald-600', bar: 'bg-emerald-500' },
  purple: { icon: 'bg-purple-100 text-purple-600', bar: 'bg-purple-500' },
  orange: { icon: 'bg-orange-100 text-orange-600', bar: 'bg-orange-500' },
};
@Component({
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-stat-card',
  styleUrl: './stat-card.css',
  templateUrl: './stat-card.html',
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input.required<string>();
  readonly tone = input<StatTone>('blue');
  readonly delta = input<number | null>(null);

  protected readonly tones = computed(() => TONES[this.tone()]);
  protected readonly deltaText = computed(() => {
    const d = this.delta();
    if (d === null) return '';
    return `${d > 0 ? '↑' : d < 0 ? '↓' : ''} ${Math.abs(d)}%`;
  });
  protected readonly deltaClass = computed(() => {
    const d = this.delta() ?? 0;
    return d > 0 ? 'text-emerald-600' : d < 0 ? 'text-red-500' : 'text-slate-400';
  });
}
