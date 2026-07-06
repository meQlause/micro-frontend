// The shell listens for "payroll:completed" as soon as it starts, no
// matter which route/mini-app is currently mounted. That way, if HR fires
// the event while Accounting isn't mounted yet, Accounting can still ask
// "what was the last payroll event?" when it mounts later, instead of
// missing it forever.
export interface PayrollCompletedDetail {
  runAt: string;
  amount: string;
}

let lastPayrollEvent: PayrollCompletedDetail | null = null;

window.addEventListener("payroll:completed", (e: Event) => {
  lastPayrollEvent = (e as CustomEvent<PayrollCompletedDetail>).detail;
});

export function getLastPayrollEvent(): PayrollCompletedDetail | null {
  return lastPayrollEvent;
}
