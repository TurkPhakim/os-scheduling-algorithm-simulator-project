import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ProcessForm {
  pid?: number;
  arrival: number;
  burst: number;
  priority?: number;
}

@Component({
  selector: 'app-process-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './process-dialog.component.html',
})
export class ProcessDialogComponent {
  @Input() visible = false;
  @Input() title = 'Process';
  @Input() value: ProcessForm = { arrival: 0, burst: 1, priority: 1 };

  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<ProcessForm>();

  close() {
    this.closed.emit();
  }

  save() {
    const a = Number(this.value.arrival);
    const b = Number(this.value.burst);
    const p =
      this.value.priority === undefined || this.value.priority === null
        ? undefined
        : Number(this.value.priority);

    if (!Number.isFinite(a) || a < 0) {
      alert('Arrival must be ≥ 0');
      return;
    }
    if (!Number.isFinite(b) || b <= 0) {
      alert('Burst must be > 0');
      return;
    }
    if (p !== undefined && (!Number.isInteger(p) || p <= 0)) {
      alert('Priority must be a positive integer');
      return;
    }

    this.saved.emit({ pid: this.value.pid, arrival: a, burst: b, priority: p });
  }
}
