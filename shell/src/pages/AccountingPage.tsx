import { useEffect, useRef } from "react";
import { MiniAppModule } from "../types";
import { getSharedToken } from "../auth";
import { getLastPayrollEvent } from "../payrollBuffer";

// Single-server mode: the accounting-app bundle is pre-built and copied
// into shell/public/mini-apps/accounting-app.js, so the shell can load it
// as a plain static asset from its own dev server instead of a separate port.
// Using window.location.origin (an absolute URL) instead of a root-relative
// path avoids Vite's dev server trying to run this /public asset through
// its own module transform pipeline.
const ACCOUNTING_APP_URL = `${window.location.origin}/mini-apps/accounting-app.js`;

export default function AccountingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const moduleRef = useRef<MiniAppModule | null>(null);

  useEffect(() => {
    let cancelled = false;

    import(/* @vite-ignore */ ACCOUNTING_APP_URL).then((mod: MiniAppModule) => {
      if (cancelled) return;
      moduleRef.current = mod;
      // shared auth: shell owns the token, mini-app just receives it
      // cross-app events: this is the important part for "Run Payroll" —
      // if HR already fired the event before Accounting was mounted,
      // Accounting gets the last known value here and can show it
      // immediately, instead of missing the event entirely.
      if (containerRef.current) {
        mod.mount(containerRef.current, {
          token: getSharedToken(),
          lastPayrollEvent: getLastPayrollEvent()
        });
      }
    });

    return () => {
      cancelled = true;
      moduleRef.current?.unmount();
      moduleRef.current = null;
    };
  }, []);

  return <div id="accounting-app-root" ref={containerRef} />;
}
