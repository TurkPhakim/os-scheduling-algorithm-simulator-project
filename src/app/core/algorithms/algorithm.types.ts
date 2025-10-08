import type { Process } from '../models/process.model';
import type { ScheduleResult } from '../models/schedule.model';

export type Algorithm = 'FCFS' | 'SJF' | 'SRTF' | 'LJF' | 'LRTF' | 'PRIORITY' | 'RR';

export interface RunOptions {
  quantum?: number;
}

export type SchedulingFunction = (processes: Process[], opts?: RunOptions) => ScheduleResult;
