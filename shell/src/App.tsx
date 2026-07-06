// This is the shell — it owns nav/layout and loads each mini-app's built
// bundle on demand (see HrPage / AccountingPage). It doesn't care what
// framework each mini-app uses internally: app-hr is Vue, app-accounting
// is React, and the shell treats both the same way (mount/unmount).
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import HrPage from "./pages/HrPage";
import AccountingPage from "./pages/AccountingPage";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif" }}>
        <nav
          style={{
            width: 180,
            borderRight: "1px solid #ddd",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 8
          }}
        >
          <strong>Shell</strong>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/hr">HR</NavLink>
          <NavLink to="/accounting">Accounting</NavLink>
        </nav>
        <main style={{ flex: 1, padding: 24 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hr" element={<HrPage />} />
            <Route path="/accounting" element={<AccountingPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
