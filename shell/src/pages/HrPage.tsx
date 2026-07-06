import { useEffect, useRef } from "react";
import { MiniAppModule } from "../types";
import { getSharedToken } from "../auth";
import { getLastPayrollEvent } from "../payrollBuffer";

// Single-server mode: the hr-app bundle is pre-built and copied into
// shell/public/mini-apps/hr-app.js, so the shell can load it as a plain
// static asset from its own dev server instead of a separate port.
// Using window.location.origin (an absolute URL) instead of a root-relative
// path avoids Vite's dev server trying to run this /public asset through
// its own module transform pipeline.
const HR_APP_URL = `${window.location.origin}/mini-apps/hr-app.js`;

export default function HrPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const moduleRef = useRef<MiniAppModule | null>(null);

  useEffect(() => {
    let cancelled = false;

    import(/* @vite-ignore */ HR_APP_URL).then((mod: MiniAppModule) => {
      if (cancelled) return;
      moduleRef.current = mod;
      // shared auth: shell owns the token, mini-app just receives it
      // cross-app events: pass along the last known payroll event too,
      // in case HR mounts after it already fired (e.g. by another tab/route)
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

  return <div id="hr-app-root" ref={containerRef} />;
}
