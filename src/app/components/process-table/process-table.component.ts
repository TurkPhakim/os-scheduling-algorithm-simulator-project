import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStore } from '../../state/app.store';
import type { Process } from '../../core/models/process.model';
import { ProcessDialogComponent, ProcessForm } from '../process-dialog/process-dialog.component';

@Component({
  selector: 'app-process-table',
  standalone: true,
  imports: [CommonModule, ProcessDialogComponent],
  templateUrl: './process-table.component.html',
})
export class ProcessTableComponent {
  private store = inject(AppStore);

  dialogVisible = signal(false);
  dialogTitle = signal('Add Process');
  draft = signal<ProcessForm>({ arrival: 0, burst: 1, priority: 1 });

  readonly items = computed<Process[]>(() =>
    [...this.store.processes()].sort((a, b) => a.pid - b.pid)
  );

  openAdd() {
    this.dialogTitle.set('Add Process');
    this.draft.set({ arrival: 0, burst: 1, priority: 1 });
    this.dialogVisible.set(true);
  }

  openEdit(p: Process) {
    this.dialogTitle.set('Edit Process');
    this.draft.set({ pid: p.pid, arrival: p.arrival, burst: p.burst, priority: p.priority });
    this.dialogVisible.set(true);
  }

  remove(pid: number) {
    this.store.removeProcess(pid);
  }

  onDialogSave(form: ProcessForm) {
    if (form.pid) {
      this.store.updateProcess({
        pid: form.pid,
        arrival: form.arrival,
        burst: form.burst,
        priority: form.priority,
      });
    } else {
      this.store.addProcess({ arrival: form.arrival, burst: form.burst, priority: form.priority });
    }
    this.dialogVisible.set(false);
  }

  onDialogClose() {
    this.dialogVisible.set(false);
  }
}
