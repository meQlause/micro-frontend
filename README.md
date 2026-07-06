# micro-frontend-demo

## 1. Run the apps

There are two ways to run this demo. Option A is the simplest (one server).
Option B is closer to how this would really work in production (each
mini-app on its own server/port).

### Option A — single server (recommended for just trying it out)

Build both mini-apps once, copy their bundles into the shell, then run only
the shell's dev server:

```bash
# from the repo root
./build-mini-apps.sh   # builds app-hr and app-accounting,
                        # copies hr-app.js and accounting-app.js
                        # into shell/public/mini-apps/

cd shell
npm install
npm run dev             # http://localhost:5000
```

Open http://localhost:5000 and click "HR" / "Accounting" in the sidebar.
The shell fetches `/mini-apps/hr-app.js` and `/mini-apps/accounting-app.js`
from its own dev server — no other server needed. If you change a mini-app,
re-run `./build-mini-apps.sh` and reload the browser.

### Option B — 3 separate servers (simulates independent deploys)

Open 3 terminal windows, one per app, and point the shell at each app's own
port instead of `/mini-apps/...` (see comments in `shell/src/pages/HrPage.tsx`
and `AccountingPage.tsx` — swap the URL back to `http://localhost:5001/hr-app.js`
/ `http://localhost:5002/accounting-app.js`):

```bash
# Terminal 1
cd app-hr && npm install && npm run build && npm run preview   # :5001

# Terminal 2
cd app-accounting && npm install && npm run build && npm run preview   # :5002

# Terminal 3
cd shell && npm install && npm run dev   # :5000
```

`npm run dev` in a mini-app serves source, not its built lib bundle — use
`npm run build && npm run preview` so the real `hr-app.js` / `accounting-app.js`
files are served.

## 2. Shell vs micro-frontend

- **Shell** (`shell/`) is the host app. It owns the page layout, the sidebar,
  and the router. It never contains business UI for HR or Accounting itself.
- **Micro-frontend / mini-app** (`app-hr/`, `app-accounting/`) is a small,
  independently built and deployed app owning one feature. Each is a
  separate npm project with its own framework, build, and dev server.
- The shell only knows two things about a mini-app: a URL to its built JS
  bundle, and that the bundle exports `mount(container)` / `unmount()`.

## 3. Mount/unmount without a full page reload

The shell's router renders an empty container `<div>` for `/hr` and
`/accounting`. When that route mounts, the shell does a dynamic
`import()` of the mini-app's bundle URL (e.g.
`http://localhost:5001/hr-app.js`) and calls its exported `mount()`,
passing the container element. When the route unmounts (user navigates
away), the shell calls the mini-app's `unmount()`. All of this happens
client-side inside the single-page app — no `<a href>` navigation, no
browser reload. Vue mounts/unmounts its own component tree inside
`app-hr`, React mounts/unmounts its own root inside `app-accounting`;
the shell doesn't need to know how.

Note: Option A copies bundles into `shell/public/` at build time, which is
simple but couples the mini-apps to the shell's deploy again — you'd have to
rebuild/redeploy the shell whenever a mini-app changes. Option B (each
mini-app served from its own URL, loaded at runtime) is what actually gives
you independent deploys; Option A is just a convenience for local dev.

## 4. What would change in production

- Each mini-app's bundle would be built and pushed to its own CDN URL
  (e.g. `https://cdn.company.com/hr/v1.4.2/hr-app.js`) instead of
  `localhost:PORT`.
- Each mini-app would have its own CI/CD pipeline and repo, deployable
  independently of the shell and of other mini-apps.
- The shell would resolve mini-app URLs from a small "app registry"
  (config or service) rather than hardcoding them, to support versioning
  and rollbacks per team.
- Shared concerns (design tokens, auth, error boundaries around each
  mounted mini-app) would need explicit contracts, since each mini-app
  is built and released independently.

## 5. Cross-app communication & shared auth (kept simple, on purpose)

Two small additions show how independently-built mini-apps can still talk
to each other and share a session, without importing each other's code:

- **Cross-app events**: `app-hr` has a "Run Payroll" button that does
  `window.dispatchEvent(new CustomEvent("payroll:completed", { detail }))`.
  `app-accounting` adds a plain `window.addEventListener("payroll:completed", ...)`
  in its `mount()` and removes it in `unmount()`. Neither app imports or
  knows about the other — they only agree on an event name and a shape for
  `detail`.

  Since only one mini-app is mounted at a time in this route-based demo,
  a plain listener alone would miss the event if Accounting isn't mounted
  yet when HR fires it. `shell/src/payrollBuffer.ts` fixes that: the shell
  attaches its own `payroll:completed` listener once, at startup (imported
  as a side effect in `main.tsx`), and remembers the last event. When
  Accounting mounts, the shell passes that remembered value in as
  `lastPayrollEvent` alongside the token, so Accounting can show it even if
  it mounted after the click happened. Try it: go to HR, click "Run
  Payroll", then switch to Accounting — you'll see the notice either way.
- **Shared auth**: `shell/src/auth.ts` has one fake `getSharedToken()`. The
  shell calls `mod.mount(container, { token: getSharedToken() })` for both
  mini-apps. Each mini-app just displays the token it was given — it never
  fetches or generates its own. In production `getSharedToken()` would read
  a real session (cookie, `localStorage`, or an in-memory auth store) and
  each mini-app would use it to authenticate its own API/WebSocket calls.

Both patterns are intentionally the simplest possible version: a global
`window` event bus and a one-function token getter. For anything bigger
than a demo you'd want a typed pub/sub helper (still just wrapping `window`
events) and a real auth/session library, but the shape of the contract —
shell owns auth, mini-apps agree on event names — stays the same.
