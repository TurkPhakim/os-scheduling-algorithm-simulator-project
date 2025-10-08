import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Child Components (Standalone)
import { ControlsBarComponent } from './components/controls-bar/controls-bar.component';
import { ProcessTableComponent } from './components/process-table/process-table.component';
import { GanttChartComponent } from './components/gantt-chart/gantt-chart.component';
import { MetricsSummaryComponent } from './components/metrics-summary/metrics-summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ControlsBarComponent,
    ProcessTableComponent,
    GanttChartComponent,
    MetricsSummaryComponent,
  ],
  templateUrl: './app.html',
})
export class AppComponent {}
