import { Injectable } from '@angular/core';
import type { Process } from '../models/process.model';
import type { ScheduleResult } from '../models/schedule.model';
import type { Algorithm, RunOptions } from '../algorithms/algorithm.types';
import { runFCFS } from '../algorithms/fcfs';
import { runSJF } from '../algorithms/sjf';
import { runSRTF } from '../algorithms/srtf';
import { runLJF } from '../algorithms/ljf';
import { runLRTF } from '../algorithms/lrtf';
import { runPriority } from '../algorithms/priority';
import { runRR } from '../algorithms/rr';

@Injectable({ providedIn: 'root' })
export class SchedulerService {
  private readonly strategies: Record<
    Algorithm,
    (ps: Process[], opts?: RunOptions) => ScheduleResult
  > = {
    FCFS: (ps) => runFCFS(ps),
    SJF: (ps) => runSJF(ps),
    SRTF: (ps) => runSRTF(ps),
    LJF: (ps) => runLJF(ps),
    LRTF: (ps) => runLRTF(ps),
    PRIORITY: (ps) => runPriority(ps),
    RR: (ps, opts) => runRR(ps, opts?.quantum ?? 1),
  };

  run(algo: Algorithm, processes: Process[], opts?: RunOptions): ScheduleResult {
    if (!Array.isArray(processes) || processes.length === 0) {
      throw new Error('No processes to schedule.');
    }

    if (algo === 'RR') {
      const q = opts?.quantum;
      if (!Number.isFinite(q as number) || (q as number) < 1) {
        throw new Error('Round Robin requires a valid quantum (>= 1).');
      }
    }

    const strategy = this.strategies[algo];
    if (!strategy) {
      throw new Error(`Unsupported algorithm: ${algo}`);
    }

    const input = processes.map((p) => ({ ...p }));
    return strategy(input, opts);
  }
}
