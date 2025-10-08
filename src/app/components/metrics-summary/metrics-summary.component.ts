import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStore } from '../../state/app.store';
import type { Process } from '../../core/models/process.model';

@Component({
  selector: 'app-metrics-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metrics-summary.component.html',
})
export class MetricsSummaryComponent {
  private store = inject(AppStore);

  readonly processes = computed<Process[]>(() =>
    [...this.store.processes()].sort((a, b) => a.pid - b.pid)
  );

  readonly result = computed(() => this.store.result());
  readonly avgWaiting = computed(() => this.result()?.avgWaiting ?? 0);
  readonly avgTurnaround = computed(() => this.result()?.avgTurnaround ?? 0);
  readonly throughput = computed(() => this.result()?.throughput ?? 0);
  readonly utilization = computed(() => this.result()?.cpuUtilization ?? 0);

  sumWaiting() {
    const res = this.result();
    if (!res) return 0;
    return this.processes().reduce((s, p) => s + (res.waitingTimes[p.pid] ?? 0), 0);
  }

  sumTurnaround() {
    const res = this.result();
    if (!res) return 0;
    return this.processes().reduce((s, p) => s + (res.turnaroundTimes[p.pid] ?? 0), 0);
  }
}
