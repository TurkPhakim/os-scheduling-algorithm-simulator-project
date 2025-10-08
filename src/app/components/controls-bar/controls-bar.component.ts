import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import type { Algorithm } from '../../core/algorithms/algorithm.types';
import { AppStore } from '../../state/app.store';

@Component({
  selector: 'app-controls-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './controls-bar.component.html',
})
export class ControlsBarComponent {
  private store = inject(AppStore);

  readonly algoOptions: ReadonlyArray<{ value: Algorithm; label: string }> = [
    { value: 'FCFS', label: 'FCFS (First Come, First Served)' },
    { value: 'SJF', label: 'SJF (Shortest Job First)' },
    { value: 'SRTF', label: 'Shortest Remaining Time First (SRTF)' },
    { value: 'LJF', label: 'LJF (Longest Job First)' },
    { value: 'LRTF', label: 'Longest Remaining Time First (LRTF)' },
    { value: 'PRIORITY', label: 'Priority Scheduling' },
    { value: 'RR', label: 'Round Robin (RR)' },
  ];

  algos: Algorithm[] = this.algoOptions.map((o) => o.value);

  // Store Bindings
  get algorithm() {
    return this.store.algorithm();
  }
  get quantum() {
    return this.store.quantum();
  }

  readonly processCount = computed(() => this.store.processes().length);
  get rrMode() {
    return this.algorithm === 'RR';
  }

  get canRun(): boolean {
    if (this.processCount() === 0) return false;
    if (this.rrMode && (!Number.isFinite(this.quantum) || this.quantum < 1)) return false;
    return true;
  }

  setAlgorithm(a: Algorithm) {
    this.store.setAlgorithm(a);
  }
  setQuantum(q: number) {
    const val = Number(q);
    if (!Number.isFinite(val)) return;
    try {
      this.store.setQuantum(val);
    } catch {}
  }

  run() {
    try {
      this.store.run();
    } catch (err: any) {
      alert(err?.message ?? 'Run failed.');
    }
  }

  // Confirm Clear (Modal)
  confirmOpen = signal(false);
  openConfirm() {
    this.confirmOpen.set(true);
  }
  closeConfirm() {
    this.confirmOpen.set(false);
  }
  confirmClear() {
    this.store.clearAll();
    this.confirmOpen.set(false);
  }
}
