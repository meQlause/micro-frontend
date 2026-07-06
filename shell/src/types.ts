// Options the shell passes into every mini-app's mount().
// - token: the shell's half of the "shared auth" contract — it owns the
//   token and hands it down, mini-apps don't know or care how it was obtained.
// - lastPayrollEvent: the shell's half of the "cross-app events" contract —
//   in case a mini-app mounts *after* an event already fired, the shell
//   hands it the last known value so the mini-app can catch up.
export interface MiniAppMountOptions {
  token: string;
  lastPayrollEvent?: { runAt: string; amount: string } | null;
}

export interface MiniAppModule {
  mount: (container: HTMLElement, options: MiniAppMountOptions) => void;
  unmount: () => void;
}
