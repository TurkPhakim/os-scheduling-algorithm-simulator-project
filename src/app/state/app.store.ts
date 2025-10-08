// src/app/state/app.store.ts
import { Injectable, computed, signal, inject } from '@angular/core';

import type { Process } from '../core/models/process.model';
import { isValidProcess } from '../core/models/process.model';
import type { ScheduleResult } from '../core/models/schedule.model';

import type { Algorithm, RunOptions } from '../core/algorithms/algorithm.types';
import { SchedulerService } from '../core/services/scheduler.service';
import { IdSeqService } from '../core/services/id-seq.service';

@Injectable({ providedIn: 'root' })
export class AppStore {
  private readonly scheduler = inject(SchedulerService);
  private readonly idseq = inject(IdSeqService);

  private readonly _processes = signal<Process[]>([]);
  private readonly _algorithm = signal<Algorithm>('FCFS');
  private readonly _quantum = signal<number>(2);
  private readonly _result = signal<ScheduleResult | null>(null);

  readonly processes = computed(() => this._processes());
  readonly algorithm = computed(() => this._algorithm());
  readonly quantum = computed(() => this._quantum());
  readonly result = computed(() => this._result());

  setAlgorithm(algo: Algorithm): void {
    this._algorithm.set(algo);
  }

  setQuantum(q: number): void {
    if (!Number.isFinite(q) || q < 1) {
      throw new Error('Quantum must be >= 1.');
    }
    this._quantum.set(Math.floor(q));
  }

  addProcess(input: Omit<Process, 'pid'>): void {
    const pid = this.idseq.generate(this._processes());
    const p: Process = { pid, ...input };

    if (!isValidProcess(p)) {
      throw new Error('Invalid process data.');
    }

    this._processes.update((list) => [...list, p]);
  }

  updateProcess(updated: Process): void {
    if (!isValidProcess(updated)) {
      throw new Error('Invalid process data.');
    }
    this._processes.update((list) => {
      const idx = list.findIndex((x) => x.pid === updated.pid);
      if (idx === -1) return list;
      const next = list.slice();
      next[idx] = { ...updated };
      return next;
    });
  }

  removeProcess(pid: number): void {
    this._processes.update((list) => list.filter((p) => p.pid !== pid));
  }

  clearAll(): void {
    this._processes.set([]);
    this._result.set(null);
    this.idseq.reset(1);
  }

  run(): void {
    const ps = this._processes();
    if (!ps.length) {
      throw new Error('Please add at least one process.');
    }

    for (const p of ps) {
      if (!isValidProcess(p)) {
        throw new Error(`Invalid process: PID ${p.pid}.`);
      }
    }

    const algo = this._algorithm();
    const opts: RunOptions = {};
    if (algo === 'RR') {
      const q = this._quantum();
      if (!Number.isFinite(q) || q < 1) {
        throw new Error('Round Robin requires quantum >= 1.');
      }
      opts.quantum = Math.floor(q);
    }

    const result = this.scheduler.run(algo, ps, opts);
    this._result.set(result);
  }

  seedDemo(): void {
    const demo: Process[] = [
      { pid: this.idseq.generate(), arrival: 0, burst: 5, priority: 2 },
      { pid: this.idseq.generate(), arrival: 1, burst: 3, priority: 1 },
      { pid: this.idseq.generate(), arrival: 2, burst: 8, priority: 3 },
    ];
    this._processes.set(demo);
    this._result.set(null);
  }
}
