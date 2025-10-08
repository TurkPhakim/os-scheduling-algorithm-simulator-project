import { Injectable } from '@angular/core';
import type { Process } from '../models/process.model';

@Injectable({ providedIn: 'root' })
export class IdSeqService {
  private nextId = 1;

  generate(currentList?: Process[]): number {
    if (!currentList || currentList.length === 0) {
      return this.nextId++;
    }
    const used = new Set(currentList.map((p) => p.pid));
    while (used.has(this.nextId)) {
      this.nextId++;
    }
    return this.nextId++;
  }

  reset(to: number = 1): void {
    if (!Number.isInteger(to) || to < 1) to = 1;
    this.nextId = to;
  }

  reseedFromCurrent(list: Process[]): void {
    const maxPid = list.length ? Math.max(...list.map((p) => p.pid)) : 0;
    this.nextId = Math.max(this.nextId, maxPid + 1);
  }

  peek(): number {
    return this.nextId;
  }
}
