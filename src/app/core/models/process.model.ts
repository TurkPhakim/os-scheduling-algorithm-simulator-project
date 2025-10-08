/**
 * ข้อมูลอินพุตจากตาราง/ฟอร์มสำหรับจำลองการจัดตารางเวลา (Scheduling)
 * - pid: แจกโดย id-seq.service (เลขบวกไม่ซ้ำ)
 * - arrival: เวลาเข้าระบบของโปรเซส (>= 0)
 * - burst: เวลาที่ต้องใช้ CPU (> 0)
 * - priority: เลขยิ่งน้อยยิ่งสำคัญ (ใช้เฉพาะอัลกอริทึม Priority; non-preemptive อื่น ๆ จะไม่ใช้)
 */
export interface Process {
  pid: number;
  arrival: number;
  burst: number;
  priority?: number;
}

export function isValidProcess(p: Process): boolean {
  const arrivalOk = Number.isFinite(p.arrival) && p.arrival >= 0;
  const burstOk = Number.isFinite(p.burst) && p.burst > 0;
  const pidOk = Number.isInteger(p.pid) && p.pid > 0;
  const priorityOk =
    p.priority === undefined || (Number.isInteger(p.priority) && (p.priority as number) > 0);

  return arrivalOk && burstOk && pidOk && priorityOk;
}
