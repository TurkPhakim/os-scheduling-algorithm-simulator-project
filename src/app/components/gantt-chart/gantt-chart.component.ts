import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStore } from '../../state/app.store';

@Component({
  selector: 'app-gantt-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gantt-chart.component.html',
})
export class GanttChartComponent {
  private store = inject(AppStore);

  readonly processes = computed(() => this.store.processes());
  readonly result = computed(() => this.store.result());
  readonly totalTime = computed(() => this.result()?.gantt.at(-1)?.end ?? 0);

  blocksFor(pid: number) {
    return (this.result()?.gantt ?? []).filter((b) => b.pid === pid);
  }

  widthPct(start: number, end: number): string {
    const total = this.totalTime() || 1;
    return (((end - start) / total) * 100).toFixed(4) + '%';
  }

  offsetPct(start: number): string {
    const total = this.totalTime() || 1;
    return ((start / total) * 100).toFixed(4) + '%';
  }
}
