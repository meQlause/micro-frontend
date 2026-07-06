/**
* @vue/shared v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Rs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const V = {}, ke = [], Oe = () => {
}, Fn = () => !1, zt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Xt = (e) => e.startsWith("onUpdate:"), ee = Object.assign, Ms = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, Ur = Object.prototype.hasOwnProperty, H = (e, t) => Ur.call(e, t), P = Array.isArray, et = (e) => Ot(e) === "[object Map]", Dn = (e) => Ot(e) === "[object Set]", tn = (e) => Ot(e) === "[object Date]", M = (e) => typeof e == "function", J = (e) => typeof e == "string", Ae = (e) => typeof e == "symbol", L = (e) => e !== null && typeof e == "object", Hn = (e) => (L(e) || M(e)) && M(e.then) && M(e.catch), jn = Object.prototype.toString, Ot = (e) => jn.call(e), Vr = (e) => Ot(e).slice(8, -1), Nn = (e) => Ot(e) === "[object Object]", Is = (e) => J(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pt = /* @__PURE__ */ Rs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Zt = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (s) => t[s] || (t[s] = e(s));
}, Br = /-\w/g, ue = Zt(
  (e) => e.replace(Br, (t) => t.slice(1).toUpperCase())
), Wr = /\B([A-Z])/g, Xe = Zt(
  (e) => e.replace(Wr, "-$1").toLowerCase()
), Ln = Zt((e) => e.charAt(0).toUpperCase() + e.slice(1)), ls = Zt(
  (e) => e ? `on${Ln(e)}` : ""
), Te = (e, t) => !Object.is(e, t), os = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, $n = (e, t, s, n = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, qr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let sn;
const Qt = () => sn || (sn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Fs(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const n = e[s], r = J(n) ? zr(n) : Fs(n);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (J(e) || L(e))
    return e;
}
const Jr = /;(?![^(]*\))/g, Gr = /:([^]+)/, Yr = /\/\*[^]*?\*\//g;
function zr(e) {
  const t = {};
  return e.replace(Yr, "").split(Jr).forEach((s) => {
    if (s) {
      const n = s.split(Gr);
      n.length > 1 && (t[n[0].trim()] = n[1].trim());
    }
  }), t;
}
function Ds(e) {
  let t = "";
  if (J(e))
    t = e;
  else if (P(e))
    for (let s = 0; s < e.length; s++) {
      const n = Ds(e[s]);
      n && (t += n + " ");
    }
  else if (L(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const Xr = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Zr = /* @__PURE__ */ Rs(Xr);
function Kn(e) {
  return !!e || e === "";
}
function Qr(e, t) {
  if (e.length !== t.length) return !1;
  let s = !0;
  for (let n = 0; s && n < e.length; n++)
    s = Hs(e[n], t[n]);
  return s;
}
function Hs(e, t) {
  if (e === t) return !0;
  let s = tn(e), n = tn(t);
  if (s || n)
    return s && n ? e.getTime() === t.getTime() : !1;
  if (s = Ae(e), n = Ae(t), s || n)
    return e === t;
  if (s = P(e), n = P(t), s || n)
    return s && n ? Qr(e, t) : !1;
  if (s = L(e), n = L(t), s || n) {
    if (!s || !n)
      return !1;
    const r = Object.keys(e).length, i = Object.keys(t).length;
    if (r !== i)
      return !1;
    for (const l in e) {
      const o = e.hasOwnProperty(l), c = t.hasOwnProperty(l);
      if (o && !c || !o && c || !Hs(e[l], t[l]))
        return !1;
    }
  }
  return String(e) === String(t);
}
const Un = (e) => !!(e && e.__v_isRef === !0), $t = (e) => J(e) ? e : e == null ? "" : P(e) || L(e) && (e.toString === jn || !M(e.toString)) ? Un(e) ? $t(e.value) : JSON.stringify(e, Vn, 2) : String(e), Vn = (e, t) => Un(t) ? Vn(e, t.value) : et(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [n, r], i) => (s[fs(n, i) + " =>"] = r, s),
    {}
  )
} : Dn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => fs(s))
} : Ae(t) ? fs(t) : L(t) && !P(t) && !Nn(t) ? String(t) : t, fs = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Ae(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
/**
* @vue/reactivity v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Z;
class kr {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Z && (Z.active ? (this.parent = Z, this.index = (Z.scopes || (Z.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].pause();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes)
        for (t = 0, s = this.scopes.length; t < s; t++)
          this.scopes[t].resume();
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = Z;
      try {
        return Z = this, t();
      } finally {
        Z = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Z, Z = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Z === this)
        Z = this.prevScope;
      else {
        let t = Z;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        for (s = 0, n = this.scopes.length; s < n; s++)
          this.scopes[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ei() {
  return Z;
}
let U;
const cs = /* @__PURE__ */ new WeakSet();
class Bn {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Z && (Z.active ? Z.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, cs.has(this) && (cs.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || qn(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, nn(this), Jn(this);
    const t = U, s = ae;
    U = this, ae = !0;
    try {
      return this.fn();
    } finally {
      Gn(this), U = t, ae = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Ls(t);
      this.deps = this.depsTail = void 0, nn(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? cs.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ys(this) && this.run();
  }
  get dirty() {
    return ys(this);
  }
}
let Wn = 0, gt, _t;
function qn(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _t, _t = e;
    return;
  }
  e.next = gt, gt = e;
}
function js() {
  Wn++;
}
function Ns() {
  if (--Wn > 0)
    return;
  if (_t) {
    let t = _t;
    for (_t = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; gt; ) {
    let t = gt;
    for (gt = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (n) {
          e || (e = n);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function Jn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Gn(e) {
  let t, s = e.depsTail, n = s;
  for (; n; ) {
    const r = n.prevDep;
    n.version === -1 ? (n === s && (s = r), Ls(n), ti(n)) : t = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = r;
  }
  e.deps = t, e.depsTail = s;
}
function ys(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Yn(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Yn(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === St) || (e.globalVersion = St, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ys(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = U, n = ae;
  U = e, ae = !0;
  try {
    Jn(e);
    const r = e.fn(e._value);
    (t.version === 0 || Te(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    U = s, ae = n, Gn(e), e.flags &= -3;
  }
}
function Ls(e, t = !1) {
  const { dep: s, prevSub: n, nextSub: r } = e;
  if (n && (n.nextSub = r, e.prevSub = void 0), r && (r.prevSub = n, e.nextSub = void 0), s.subs === e && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      Ls(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function ti(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ae = !0;
const zn = [];
function Pe() {
  zn.push(ae), ae = !1;
}
function Re() {
  const e = zn.pop();
  ae = e === void 0 ? !0 : e;
}
function nn(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = U;
    U = void 0;
    try {
      t();
    } finally {
      U = s;
    }
  }
}
let St = 0;
class si {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class $s {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!U || !ae || U === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== U)
      s = this.activeLink = new si(U, this), U.deps ? (s.prevDep = U.depsTail, U.depsTail.nextDep = s, U.depsTail = s) : U.deps = U.depsTail = s, Xn(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = U.depsTail, s.nextDep = void 0, U.depsTail.nextDep = s, U.depsTail = s, U.deps === s && (U.deps = n);
    }
    return s;
  }
  trigger(t) {
    this.version++, St++, this.notify(t);
  }
  notify(t) {
    js();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Ns();
    }
  }
}
function Xn(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let n = t.deps; n; n = n.nextDep)
        Xn(n);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const xs = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ Symbol(
  ""
), vs = /* @__PURE__ */ Symbol(
  ""
), wt = /* @__PURE__ */ Symbol(
  ""
);
function Q(e, t, s) {
  if (ae && U) {
    let n = xs.get(e);
    n || xs.set(e, n = /* @__PURE__ */ new Map());
    let r = n.get(s);
    r || (n.set(s, r = new $s()), r.map = n, r.key = s), r.track();
  }
}
function De(e, t, s, n, r, i) {
  const l = xs.get(e);
  if (!l) {
    St++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (js(), t === "clear")
    l.forEach(o);
  else {
    const c = P(e), d = c && Is(s);
    if (c && s === "length") {
      const a = Number(n);
      l.forEach((p, w) => {
        (w === "length" || w === wt || !Ae(w) && w >= a) && o(p);
      });
    } else
      switch ((s !== void 0 || l.has(void 0)) && o(l.get(s)), d && o(l.get(wt)), t) {
        case "add":
          c ? d && o(l.get("length")) : (o(l.get(Ye)), et(e) && o(l.get(vs)));
          break;
        case "delete":
          c || (o(l.get(Ye)), et(e) && o(l.get(vs)));
          break;
        case "set":
          et(e) && o(l.get(Ye));
          break;
      }
  }
  Ns();
}
function Ze(e) {
  const t = /* @__PURE__ */ D(e);
  return t === e ? t : (Q(t, "iterate", wt), /* @__PURE__ */ ce(e) ? t : t.map(de));
}
function kt(e) {
  return Q(e = /* @__PURE__ */ D(e), "iterate", wt), e;
}
function Se(e, t) {
  return /* @__PURE__ */ je(e) ? nt(/* @__PURE__ */ ze(e) ? de(t) : t) : de(t);
}
const ni = {
  __proto__: null,
  [Symbol.iterator]() {
    return us(this, Symbol.iterator, (e) => Se(this, e));
  },
  concat(...e) {
    return Ze(this).concat(
      ...e.map((t) => P(t) ? Ze(t) : t)
    );
  },
  entries() {
    return us(this, "entries", (e) => (e[1] = Se(this, e[1]), e));
  },
  every(e, t) {
    return Me(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Me(
      this,
      "filter",
      e,
      t,
      (s) => s.map((n) => Se(this, n)),
      arguments
    );
  },
  find(e, t) {
    return Me(
      this,
      "find",
      e,
      t,
      (s) => Se(this, s),
      arguments
    );
  },
  findIndex(e, t) {
    return Me(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Me(
      this,
      "findLast",
      e,
      t,
      (s) => Se(this, s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Me(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Me(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return as(this, "includes", e);
  },
  indexOf(...e) {
    return as(this, "indexOf", e);
  },
  join(e) {
    return Ze(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return as(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Me(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ct(this, "pop");
  },
  push(...e) {
    return ct(this, "push", e);
  },
  reduce(e, ...t) {
    return rn(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return rn(this, "reduceRight", e, t);
  },
  shift() {
    return ct(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Me(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ct(this, "splice", e);
  },
  toReversed() {
    return Ze(this).toReversed();
  },
  toSorted(e) {
    return Ze(this).toSorted(e);
  },
  toSpliced(...e) {
    return Ze(this).toSpliced(...e);
  },
  unshift(...e) {
    return ct(this, "unshift", e);
  },
  values() {
    return us(this, "values", (e) => Se(this, e));
  }
};
function us(e, t, s) {
  const n = kt(e), r = n[t]();
  return n !== e && !/* @__PURE__ */ ce(e) && (r._next = r.next, r.next = () => {
    const i = r._next();
    return i.done || (i.value = s(i.value)), i;
  }), r;
}
const ri = Array.prototype;
function Me(e, t, s, n, r, i) {
  const l = kt(e), o = l !== e && !/* @__PURE__ */ ce(e), c = l[t];
  if (c !== ri[t]) {
    const p = c.apply(e, i);
    return o ? de(p) : p;
  }
  let d = s;
  l !== e && (o ? d = function(p, w) {
    return s.call(this, Se(e, p), w, e);
  } : s.length > 2 && (d = function(p, w) {
    return s.call(this, p, w, e);
  }));
  const a = c.call(l, d, n);
  return o && r ? r(a) : a;
}
function rn(e, t, s, n) {
  const r = kt(e), i = r !== e && !/* @__PURE__ */ ce(e);
  let l = s, o = !1;
  r !== e && (i ? (o = n.length === 0, l = function(d, a, p) {
    return o && (o = !1, d = Se(e, d)), s.call(this, d, Se(e, a), p, e);
  }) : s.length > 3 && (l = function(d, a, p) {
    return s.call(this, d, a, p, e);
  }));
  const c = r[t](l, ...n);
  return o ? Se(e, c) : c;
}
function as(e, t, s) {
  const n = /* @__PURE__ */ D(e);
  Q(n, "iterate", wt);
  const r = n[t](...s);
  return (r === -1 || r === !1) && /* @__PURE__ */ Bs(s[0]) ? (s[0] = /* @__PURE__ */ D(s[0]), n[t](...s)) : r;
}
function ct(e, t, s = []) {
  Pe(), js();
  const n = (/* @__PURE__ */ D(e))[t].apply(e, s);
  return Ns(), Re(), n;
}
const ii = /* @__PURE__ */ Rs("__proto__,__v_isRef,__isVue"), Zn = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Ae)
);
function li(e) {
  Ae(e) || (e = String(e));
  const t = /* @__PURE__ */ D(this);
  return Q(t, "has", e), t.hasOwnProperty(e);
}
class Qn {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, n) {
    if (s === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (s === "__v_isReactive")
      return !r;
    if (s === "__v_isReadonly")
      return r;
    if (s === "__v_isShallow")
      return i;
    if (s === "__v_raw")
      return n === (r ? i ? _i : sr : i ? tr : er).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(n) ? t : void 0;
    const l = P(t);
    if (!r) {
      let c;
      if (l && (c = ni[s]))
        return c;
      if (s === "hasOwnProperty")
        return li;
    }
    const o = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ k(t) ? t : n
    );
    if ((Ae(s) ? Zn.has(s) : ii(s)) || (r || Q(t, "get", s), i))
      return o;
    if (/* @__PURE__ */ k(o)) {
      const c = l && Is(s) ? o : o.value;
      return r && L(c) ? /* @__PURE__ */ ws(c) : c;
    }
    return L(o) ? r ? /* @__PURE__ */ ws(o) : /* @__PURE__ */ Us(o) : o;
  }
}
class kn extends Qn {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, n, r) {
    let i = t[s];
    const l = P(t) && Is(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ je(i);
      if (!/* @__PURE__ */ ce(n) && !/* @__PURE__ */ je(n) && (i = /* @__PURE__ */ D(i), n = /* @__PURE__ */ D(n)), !l && /* @__PURE__ */ k(i) && !/* @__PURE__ */ k(n))
        return d || (i.value = n), !0;
    }
    const o = l ? Number(s) < t.length : H(t, s), c = Reflect.set(
      t,
      s,
      n,
      /* @__PURE__ */ k(t) ? t : r
    );
    return t === /* @__PURE__ */ D(r) && c && (o ? Te(n, i) && De(t, "set", s, n) : De(t, "add", s, n)), c;
  }
  deleteProperty(t, s) {
    const n = H(t, s);
    t[s];
    const r = Reflect.deleteProperty(t, s);
    return r && n && De(t, "delete", s, void 0), r;
  }
  has(t, s) {
    const n = Reflect.has(t, s);
    return (!Ae(s) || !Zn.has(s)) && Q(t, "has", s), n;
  }
  ownKeys(t) {
    return Q(
      t,
      "iterate",
      P(t) ? "length" : Ye
    ), Reflect.ownKeys(t);
  }
}
class oi extends Qn {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const fi = /* @__PURE__ */ new kn(), ci = /* @__PURE__ */ new oi(), ui = /* @__PURE__ */ new kn(!0);
const Ss = (e) => e, Ht = (e) => Reflect.getPrototypeOf(e);
function ai(e, t, s) {
  return function(...n) {
    const r = this.__v_raw, i = /* @__PURE__ */ D(r), l = et(i), o = e === "entries" || e === Symbol.iterator && l, c = e === "keys" && l, d = r[e](...n), a = s ? Ss : t ? nt : de;
    return !t && Q(
      i,
      "iterate",
      c ? vs : Ye
    ), ee(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: p, done: w } = d.next();
          return w ? { value: p, done: w } : {
            value: o ? [a(p[0]), a(p[1])] : a(p),
            done: w
          };
        }
      }
    );
  };
}
function jt(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function di(e, t) {
  const s = {
    get(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ D(i), o = /* @__PURE__ */ D(r);
      e || (Te(r, o) && Q(l, "get", r), Q(l, "get", o));
      const { has: c } = Ht(l), d = t ? Ss : e ? nt : de;
      if (c.call(l, r))
        return d(i.get(r));
      if (c.call(l, o))
        return d(i.get(o));
      i !== l && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Q(/* @__PURE__ */ D(r), "iterate", Ye), r.size;
    },
    has(r) {
      const i = this.__v_raw, l = /* @__PURE__ */ D(i), o = /* @__PURE__ */ D(r);
      return e || (Te(r, o) && Q(l, "has", r), Q(l, "has", o)), r === o ? i.has(r) : i.has(r) || i.has(o);
    },
    forEach(r, i) {
      const l = this, o = l.__v_raw, c = /* @__PURE__ */ D(o), d = t ? Ss : e ? nt : de;
      return !e && Q(c, "iterate", Ye), o.forEach((a, p) => r.call(i, d(a), d(p), l));
    }
  };
  return ee(
    s,
    e ? {
      add: jt("add"),
      set: jt("set"),
      delete: jt("delete"),
      clear: jt("clear")
    } : {
      add(r) {
        const i = /* @__PURE__ */ D(this), l = Ht(i), o = /* @__PURE__ */ D(r), c = !t && !/* @__PURE__ */ ce(r) && !/* @__PURE__ */ je(r) ? o : r;
        return l.has.call(i, c) || Te(r, c) && l.has.call(i, r) || Te(o, c) && l.has.call(i, o) || (i.add(c), De(i, "add", c, c)), this;
      },
      set(r, i) {
        !t && !/* @__PURE__ */ ce(i) && !/* @__PURE__ */ je(i) && (i = /* @__PURE__ */ D(i));
        const l = /* @__PURE__ */ D(this), { has: o, get: c } = Ht(l);
        let d = o.call(l, r);
        d || (r = /* @__PURE__ */ D(r), d = o.call(l, r));
        const a = c.call(l, r);
        return l.set(r, i), d ? Te(i, a) && De(l, "set", r, i) : De(l, "add", r, i), this;
      },
      delete(r) {
        const i = /* @__PURE__ */ D(this), { has: l, get: o } = Ht(i);
        let c = l.call(i, r);
        c || (r = /* @__PURE__ */ D(r), c = l.call(i, r)), o && o.call(i, r);
        const d = i.delete(r);
        return c && De(i, "delete", r, void 0), d;
      },
      clear() {
        const r = /* @__PURE__ */ D(this), i = r.size !== 0, l = r.clear();
        return i && De(
          r,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    s[r] = ai(r, e, t);
  }), s;
}
function Ks(e, t) {
  const s = di(e, t);
  return (n, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? n : Reflect.get(
    H(s, r) && r in n ? s : n,
    r,
    i
  );
}
const hi = {
  get: /* @__PURE__ */ Ks(!1, !1)
}, pi = {
  get: /* @__PURE__ */ Ks(!1, !0)
}, gi = {
  get: /* @__PURE__ */ Ks(!0, !1)
};
const er = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap();
function mi(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Us(e) {
  return /* @__PURE__ */ je(e) ? e : Vs(
    e,
    !1,
    fi,
    hi,
    er
  );
}
// @__NO_SIDE_EFFECTS__
function bi(e) {
  return Vs(
    e,
    !1,
    ui,
    pi,
    tr
  );
}
// @__NO_SIDE_EFFECTS__
function ws(e) {
  return Vs(
    e,
    !0,
    ci,
    gi,
    sr
  );
}
function Vs(e, t, s, n, r) {
  if (!L(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = r.get(e);
  if (i)
    return i;
  const l = mi(Vr(e));
  if (l === 0)
    return e;
  const o = new Proxy(
    e,
    l === 2 ? n : s
  );
  return r.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return /* @__PURE__ */ je(e) ? /* @__PURE__ */ ze(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function je(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ce(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Bs(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function D(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ D(t) : e;
}
function yi(e) {
  return !H(e, "__v_skip") && Object.isExtensible(e) && $n(e, "__v_skip", !0), e;
}
const de = (e) => L(e) ? /* @__PURE__ */ Us(e) : e, nt = (e) => L(e) ? /* @__PURE__ */ ws(e) : e;
// @__NO_SIDE_EFFECTS__
function k(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
  return xi(e, !1);
}
function xi(e, t) {
  return /* @__PURE__ */ k(e) ? e : new vi(e, t);
}
class vi {
  constructor(t, s) {
    this.dep = new $s(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : /* @__PURE__ */ D(t), this._value = s ? t : de(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ ce(t) || /* @__PURE__ */ je(t);
    t = n ? t : /* @__PURE__ */ D(t), Te(t, s) && (this._rawValue = t, this._value = n ? t : de(t), this.dep.trigger());
  }
}
function Si(e) {
  return /* @__PURE__ */ k(e) ? e.value : e;
}
const wi = {
  get: (e, t, s) => t === "__v_raw" ? e : Si(Reflect.get(e, t, s)),
  set: (e, t, s, n) => {
    const r = e[t];
    return /* @__PURE__ */ k(r) && !/* @__PURE__ */ k(s) ? (r.value = s, !0) : Reflect.set(e, t, s, n);
  }
};
function nr(e) {
  return /* @__PURE__ */ ze(e) ? e : new Proxy(e, wi);
}
class Ci {
  constructor(t, s, n) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new $s(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = St - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    U !== this)
      return qn(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Yn(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Ti(e, t, s = !1) {
  let n, r;
  return M(e) ? n = e : (n = e.get, r = e.set), new Ci(n, r, s);
}
const Nt = {}, Vt = /* @__PURE__ */ new WeakMap();
let Ge;
function Ei(e, t = !1, s = Ge) {
  if (s) {
    let n = Vt.get(s);
    n || Vt.set(s, n = []), n.push(e);
  }
}
function Oi(e, t, s = V) {
  const { immediate: n, deep: r, once: i, scheduler: l, augmentJob: o, call: c } = s, d = (O) => r ? O : /* @__PURE__ */ ce(O) || r === !1 || r === 0 ? Ke(O, 1) : Ke(O);
  let a, p, w, C, j = !1, R = !1;
  if (/* @__PURE__ */ k(e) ? (p = () => e.value, j = /* @__PURE__ */ ce(e)) : /* @__PURE__ */ ze(e) ? (p = () => d(e), j = !0) : P(e) ? (R = !0, j = e.some((O) => /* @__PURE__ */ ze(O) || /* @__PURE__ */ ce(O)), p = () => e.map((O) => {
    if (/* @__PURE__ */ k(O))
      return O.value;
    if (/* @__PURE__ */ ze(O))
      return d(O);
    if (M(O))
      return c ? c(O, 2) : O();
  })) : M(e) ? t ? p = c ? () => c(e, 2) : e : p = () => {
    if (w) {
      Pe();
      try {
        w();
      } finally {
        Re();
      }
    }
    const O = Ge;
    Ge = a;
    try {
      return c ? c(e, 3, [C]) : e(C);
    } finally {
      Ge = O;
    }
  } : p = Oe, t && r) {
    const O = p, z = r === !0 ? 1 / 0 : r;
    p = () => Ke(O(), z);
  }
  const G = ei(), W = () => {
    a.stop(), G && G.active && Ms(G.effects, a);
  };
  if (i && t) {
    const O = t;
    t = (...z) => {
      const pe = O(...z);
      return W(), pe;
    };
  }
  let F = R ? new Array(e.length).fill(Nt) : Nt;
  const B = (O) => {
    if (!(!(a.flags & 1) || !a.dirty && !O))
      if (t) {
        const z = a.run();
        if (O || r || j || (R ? z.some((pe, ge) => Te(pe, F[ge])) : Te(z, F))) {
          w && w();
          const pe = Ge;
          Ge = a;
          try {
            const ge = [
              z,
              // pass undefined as the old value when it's changed for the first time
              F === Nt ? void 0 : R && F[0] === Nt ? [] : F,
              C
            ];
            F = z, c ? c(t, 3, ge) : (
              // @ts-expect-error
              t(...ge)
            );
          } finally {
            Ge = pe;
          }
        }
      } else
        a.run();
  };
  return o && o(B), a = new Bn(p), a.scheduler = l ? () => l(B, !1) : B, C = (O) => Ei(O, !1, a), w = a.onStop = () => {
    const O = Vt.get(a);
    if (O) {
      if (c)
        c(O, 4);
      else
        for (const z of O) z();
      Vt.delete(a);
    }
  }, t ? n ? B(!0) : F = a.run() : l ? l(B.bind(null, !0), !0) : a.run(), W.pause = a.pause.bind(a), W.resume = a.resume.bind(a), W.stop = W, W;
}
function Ke(e, t = 1 / 0, s) {
  if (t <= 0 || !L(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ k(e))
    Ke(e.value, t, s);
  else if (P(e))
    for (let n = 0; n < e.length; n++)
      Ke(e[n], t, s);
  else if (Dn(e) || et(e))
    e.forEach((n) => {
      Ke(n, t, s);
    });
  else if (Nn(e)) {
    for (const n in e)
      Ke(e[n], t, s);
    for (const n of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, n) && Ke(e[n], t, s);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function At(e, t, s, n) {
  try {
    return n ? e(...n) : e();
  } catch (r) {
    es(r, t, s);
  }
}
function he(e, t, s, n) {
  if (M(e)) {
    const r = At(e, t, s, n);
    return r && Hn(r) && r.catch((i) => {
      es(i, t, s);
    }), r;
  }
  if (P(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(he(e[i], t, s, n));
    return r;
  }
}
function es(e, t, s, n = !0) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: l } = t && t.appContext.config || V;
  if (t) {
    let o = t.parent;
    const c = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; o; ) {
      const a = o.ec;
      if (a) {
        for (let p = 0; p < a.length; p++)
          if (a[p](e, c, d) === !1)
            return;
      }
      o = o.parent;
    }
    if (i) {
      Pe(), At(i, null, 10, [
        e,
        c,
        d
      ]), Re();
      return;
    }
  }
  Ai(e, s, r, n, l);
}
function Ai(e, t, s, n = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const ne = [];
let ve = -1;
const tt = [];
let $e = null, Qe = 0;
const rr = /* @__PURE__ */ Promise.resolve();
let Bt = null;
function Pi(e) {
  const t = Bt || rr;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Ri(e) {
  let t = ve + 1, s = ne.length;
  for (; t < s; ) {
    const n = t + s >>> 1, r = ne[n], i = Ct(r);
    i < e || i === e && r.flags & 2 ? t = n + 1 : s = n;
  }
  return t;
}
function Ws(e) {
  if (!(e.flags & 1)) {
    const t = Ct(e), s = ne[ne.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Ct(s) ? ne.push(e) : ne.splice(Ri(t), 0, e), e.flags |= 1, ir();
  }
}
function ir() {
  Bt || (Bt = rr.then(or));
}
function Mi(e) {
  P(e) ? tt.push(...e) : $e && e.id === -1 ? $e.splice(Qe + 1, 0, e) : e.flags & 1 || (tt.push(e), e.flags |= 1), ir();
}
function on(e, t, s = ve + 1) {
  for (; s < ne.length; s++) {
    const n = ne[s];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid)
        continue;
      ne.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function lr(e) {
  if (tt.length) {
    const t = [...new Set(tt)].sort(
      (s, n) => Ct(s) - Ct(n)
    );
    if (tt.length = 0, $e) {
      $e.push(...t);
      return;
    }
    for ($e = t, Qe = 0; Qe < $e.length; Qe++) {
      const s = $e[Qe];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    $e = null, Qe = 0;
  }
}
const Ct = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function or(e) {
  try {
    for (ve = 0; ve < ne.length; ve++) {
      const t = ne[ve];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), At(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ve < ne.length; ve++) {
      const t = ne[ve];
      t && (t.flags &= -2);
    }
    ve = -1, ne.length = 0, lr(), Bt = null, (ne.length || tt.length) && or();
  }
}
let Ee = null, fr = null;
function Wt(e) {
  const t = Ee;
  return Ee = e, fr = e && e.type.__scopeId || null, t;
}
function Ii(e, t = Ee, s) {
  if (!t || e._n)
    return e;
  const n = (...r) => {
    n._d && bn(-1);
    const i = Wt(t);
    let l;
    try {
      l = e(...r);
    } finally {
      Wt(i), n._d && bn(1);
    }
    return l;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function qe(e, t, s, n) {
  const r = e.dirs, i = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    const o = r[l];
    i && (o.oldValue = i[l].value);
    let c = o.dir[n];
    c && (Pe(), he(c, s, 8, [
      e.el,
      o,
      e,
      t
    ]), Re());
  }
}
function Fi(e, t) {
  if (re) {
    let s = re.provides;
    const n = re.parent && re.parent.provides;
    n === s && (s = re.provides = Object.create(n)), s[e] = t;
  }
}
function Kt(e, t, s = !1) {
  const n = Dl();
  if (n || st) {
    let r = st ? st._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return s && M(t) ? t.call(n && n.proxy) : t;
  }
}
const Di = /* @__PURE__ */ Symbol.for("v-scx"), Hi = () => Kt(Di);
function ds(e, t, s) {
  return cr(e, t, s);
}
function cr(e, t, s = V) {
  const { immediate: n, deep: r, flush: i, once: l } = s, o = ee({}, s), c = t && n || !t && i !== "post";
  let d;
  if (Et) {
    if (i === "sync") {
      const C = Hi();
      d = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!c) {
      const C = () => {
      };
      return C.stop = Oe, C.resume = Oe, C.pause = Oe, C;
    }
  }
  const a = re;
  o.call = (C, j, R) => he(C, a, j, R);
  let p = !1;
  i === "post" ? o.scheduler = (C) => {
    ie(C, a && a.suspense);
  } : i !== "sync" && (p = !0, o.scheduler = (C, j) => {
    j ? C() : Ws(C);
  }), o.augmentJob = (C) => {
    t && (C.flags |= 4), p && (C.flags |= 2, a && (C.id = a.uid, C.i = a));
  };
  const w = Oi(e, t, o);
  return Et && (d ? d.push(w) : c && w()), w;
}
function ji(e, t, s) {
  const n = this.proxy, r = J(e) ? e.includes(".") ? ur(n, e) : () => n[e] : e.bind(n, n);
  let i;
  M(t) ? i = t : (i = t.handler, s = t);
  const l = Pt(this), o = cr(r, i.bind(n), s);
  return l(), o;
}
function ur(e, t) {
  const s = t.split(".");
  return () => {
    let n = e;
    for (let r = 0; r < s.length && n; r++)
      n = n[s[r]];
    return n;
  };
}
const Ni = /* @__PURE__ */ Symbol("_vte"), Li = (e) => e.__isTeleport, hs = /* @__PURE__ */ Symbol("_leaveCb");
function qs(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, qs(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ar(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function fn(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const qt = /* @__PURE__ */ new WeakMap();
function mt(e, t, s, n, r = !1) {
  if (P(e)) {
    e.forEach(
      (R, G) => mt(
        R,
        t && (P(t) ? t[G] : t),
        s,
        n,
        r
      )
    );
    return;
  }
  if (bt(n) && !r) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && mt(e, t, s, n.component.subTree);
    return;
  }
  const i = n.shapeFlag & 4 ? Ys(n.component) : n.el, l = r ? null : i, { i: o, r: c } = e, d = t && t.r, a = o.refs === V ? o.refs = {} : o.refs, p = o.setupState, w = /* @__PURE__ */ D(p), C = p === V ? Fn : (R) => fn(a, R) ? !1 : H(w, R), j = (R, G) => !(G && fn(a, G));
  if (d != null && d !== c) {
    if (cn(t), J(d))
      a[d] = null, C(d) && (p[d] = null);
    else if (/* @__PURE__ */ k(d)) {
      const R = t;
      j(d, R.k) && (d.value = null), R.k && (a[R.k] = null);
    }
  }
  if (M(c)) {
    Pe();
    try {
      At(c, o, 12, [l, a]);
    } finally {
      Re();
    }
  } else {
    const R = J(c), G = /* @__PURE__ */ k(c);
    if (R || G) {
      const W = () => {
        if (e.f) {
          const F = R ? C(c) ? p[c] : a[c] : j() || !e.k ? c.value : a[e.k];
          if (r)
            P(F) && Ms(F, i);
          else if (P(F))
            F.includes(i) || F.push(i);
          else if (R)
            a[c] = [i], C(c) && (p[c] = a[c]);
          else {
            const B = [i];
            j(c, e.k) && (c.value = B), e.k && (a[e.k] = B);
          }
        } else R ? (a[c] = l, C(c) && (p[c] = l)) : G && (j(c, e.k) && (c.value = l), e.k && (a[e.k] = l));
      };
      if (l) {
        const F = () => {
          W(), qt.delete(e);
        };
        F.id = -1, qt.set(e, F), ie(F, s);
      } else
        cn(e), W();
    }
  }
}
function cn(e) {
  const t = qt.get(e);
  t && (t.flags |= 8, qt.delete(e));
}
Qt().requestIdleCallback;
Qt().cancelIdleCallback;
const bt = (e) => !!e.type.__asyncLoader, dr = (e) => e.type.__isKeepAlive;
function $i(e, t) {
  hr(e, "a", t);
}
function Ki(e, t) {
  hr(e, "da", t);
}
function hr(e, t, s = re) {
  const n = e.__wdc || (e.__wdc = () => {
    let r = s;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (ts(t, n, s), s) {
    let r = s.parent;
    for (; r && r.parent; )
      dr(r.parent.vnode) && Ui(n, t, s, r), r = r.parent;
  }
}
function Ui(e, t, s, n) {
  const r = ts(
    t,
    e,
    n,
    !0
    /* prepend */
  );
  pr(() => {
    Ms(n[t], r);
  }, s);
}
function ts(e, t, s = re, n = !1) {
  if (s) {
    const r = s[e] || (s[e] = []), i = t.__weh || (t.__weh = (...l) => {
      Pe();
      const o = Pt(s), c = he(t, s, e, l);
      return o(), Re(), c;
    });
    return n ? r.unshift(i) : r.push(i), i;
  }
}
const Ne = (e) => (t, s = re) => {
  (!Et || e === "sp") && ts(e, (...n) => t(...n), s);
}, Vi = Ne("bm"), Bi = Ne("m"), Wi = Ne(
  "bu"
), qi = Ne("u"), Ji = Ne(
  "bum"
), pr = Ne("um"), Gi = Ne(
  "sp"
), Yi = Ne("rtg"), zi = Ne("rtc");
function Xi(e, t = re) {
  ts("ec", e, t);
}
const Zi = /* @__PURE__ */ Symbol.for("v-ndc");
function Qi(e, t, s, n) {
  let r;
  const i = s, l = P(e);
  if (l || J(e)) {
    const o = l && /* @__PURE__ */ ze(e);
    let c = !1, d = !1;
    o && (c = !/* @__PURE__ */ ce(e), d = /* @__PURE__ */ je(e), e = kt(e)), r = new Array(e.length);
    for (let a = 0, p = e.length; a < p; a++)
      r[a] = t(
        c ? d ? nt(de(e[a])) : de(e[a]) : e[a],
        a,
        void 0,
        i
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let o = 0; o < e; o++)
      r[o] = t(o + 1, o, void 0, i);
  } else if (L(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (o, c) => t(o, c, void 0, i)
      );
    else {
      const o = Object.keys(e);
      r = new Array(o.length);
      for (let c = 0, d = o.length; c < d; c++) {
        const a = o[c];
        r[c] = t(e[a], a, c, i);
      }
    }
  else
    r = [];
  return r;
}
const Cs = (e) => e ? jr(e) ? Ys(e) : Cs(e.parent) : null, yt = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ee(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Cs(e.parent),
    $root: (e) => Cs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => _r(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Ws(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Pi.bind(e.proxy)),
    $watch: (e) => ji.bind(e)
  })
), ps = (e, t) => e !== V && !e.__isScriptSetup && H(e, t), ki = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: r, props: i, accessCache: l, type: o, appContext: c } = e;
    if (t[0] !== "$") {
      const w = l[t];
      if (w !== void 0)
        switch (w) {
          case 1:
            return n[t];
          case 2:
            return r[t];
          case 4:
            return s[t];
          case 3:
            return i[t];
        }
      else {
        if (ps(n, t))
          return l[t] = 1, n[t];
        if (r !== V && H(r, t))
          return l[t] = 2, r[t];
        if (H(i, t))
          return l[t] = 3, i[t];
        if (s !== V && H(s, t))
          return l[t] = 4, s[t];
        Ts && (l[t] = 0);
      }
    }
    const d = yt[t];
    let a, p;
    if (d)
      return t === "$attrs" && Q(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (a = o.__cssModules) && (a = a[t])
    )
      return a;
    if (s !== V && H(s, t))
      return l[t] = 4, s[t];
    if (
      // global properties
      p = c.config.globalProperties, H(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, s) {
    const { data: n, setupState: r, ctx: i } = e;
    return ps(r, t) ? (r[t] = s, !0) : n !== V && H(n, t) ? (n[t] = s, !0) : H(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: n, appContext: r, props: i, type: l }
  }, o) {
    let c;
    return !!(s[o] || e !== V && o[0] !== "$" && H(e, o) || ps(t, o) || H(i, o) || H(n, o) || H(yt, o) || H(r.config.globalProperties, o) || (c = l.__cssModules) && c[o]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : H(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function un(e) {
  return P(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Ts = !0;
function el(e) {
  const t = _r(e), s = e.proxy, n = e.ctx;
  Ts = !1, t.beforeCreate && an(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: l,
    watch: o,
    provide: c,
    inject: d,
    // lifecycle
    created: a,
    beforeMount: p,
    mounted: w,
    beforeUpdate: C,
    updated: j,
    activated: R,
    deactivated: G,
    beforeDestroy: W,
    beforeUnmount: F,
    destroyed: B,
    unmounted: O,
    render: z,
    renderTracked: pe,
    renderTriggered: ge,
    errorCaptured: Le,
    serverPrefetch: Rt,
    // public API
    expose: Ve,
    inheritAttrs: it,
    // assets
    components: Mt,
    directives: It,
    filters: rs
  } = t;
  if (d && tl(d, n, null), l)
    for (const q in l) {
      const K = l[q];
      M(K) && (n[q] = K.bind(s));
    }
  if (r) {
    const q = r.call(s, s);
    L(q) && (e.data = /* @__PURE__ */ Us(q));
  }
  if (Ts = !0, i)
    for (const q in i) {
      const K = i[q], Be = M(K) ? K.bind(s, s) : M(K.get) ? K.get.bind(s, s) : Oe, Ft = !M(K) && M(K.set) ? K.set.bind(s) : Oe, We = Kl({
        get: Be,
        set: Ft
      });
      Object.defineProperty(n, q, {
        enumerable: !0,
        configurable: !0,
        get: () => We.value,
        set: (_e) => We.value = _e
      });
    }
  if (o)
    for (const q in o)
      gr(o[q], n, s, q);
  if (c) {
    const q = M(c) ? c.call(s) : c;
    Reflect.ownKeys(q).forEach((K) => {
      Fi(K, q[K]);
    });
  }
  a && an(a, e, "c");
  function te(q, K) {
    P(K) ? K.forEach((Be) => q(Be.bind(s))) : K && q(K.bind(s));
  }
  if (te(Vi, p), te(Bi, w), te(Wi, C), te(qi, j), te($i, R), te(Ki, G), te(Xi, Le), te(zi, pe), te(Yi, ge), te(Ji, F), te(pr, O), te(Gi, Rt), P(Ve))
    if (Ve.length) {
      const q = e.exposed || (e.exposed = {});
      Ve.forEach((K) => {
        Object.defineProperty(q, K, {
          get: () => s[K],
          set: (Be) => s[K] = Be,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  z && e.render === Oe && (e.render = z), it != null && (e.inheritAttrs = it), Mt && (e.components = Mt), It && (e.directives = It), Rt && ar(e);
}
function tl(e, t, s = Oe) {
  P(e) && (e = Es(e));
  for (const n in e) {
    const r = e[n];
    let i;
    L(r) ? "default" in r ? i = Kt(
      r.from || n,
      r.default,
      !0
    ) : i = Kt(r.from || n) : i = Kt(r), /* @__PURE__ */ k(i) ? Object.defineProperty(t, n, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (l) => i.value = l
    }) : t[n] = i;
  }
}
function an(e, t, s) {
  he(
    P(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function gr(e, t, s, n) {
  let r = n.includes(".") ? ur(s, n) : () => s[n];
  if (J(e)) {
    const i = t[e];
    M(i) && ds(r, i);
  } else if (M(e))
    ds(r, e.bind(s));
  else if (L(e))
    if (P(e))
      e.forEach((i) => gr(i, t, s, n));
    else {
      const i = M(e.handler) ? e.handler.bind(s) : t[e.handler];
      M(i) && ds(r, i, e);
    }
}
function _r(e) {
  const t = e.type, { mixins: s, extends: n } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: l }
  } = e.appContext, o = i.get(t);
  let c;
  return o ? c = o : !r.length && !s && !n ? c = t : (c = {}, r.length && r.forEach(
    (d) => Jt(c, d, l, !0)
  ), Jt(c, t, l)), L(t) && i.set(t, c), c;
}
function Jt(e, t, s, n = !1) {
  const { mixins: r, extends: i } = t;
  i && Jt(e, i, s, !0), r && r.forEach(
    (l) => Jt(e, l, s, !0)
  );
  for (const l in t)
    if (!(n && l === "expose")) {
      const o = sl[l] || s && s[l];
      e[l] = o ? o(e[l], t[l]) : t[l];
    }
  return e;
}
const sl = {
  data: dn,
  props: hn,
  emits: hn,
  // objects
  methods: at,
  computed: at,
  // lifecycle
  beforeCreate: se,
  created: se,
  beforeMount: se,
  mounted: se,
  beforeUpdate: se,
  updated: se,
  beforeDestroy: se,
  beforeUnmount: se,
  destroyed: se,
  unmounted: se,
  activated: se,
  deactivated: se,
  errorCaptured: se,
  serverPrefetch: se,
  // assets
  components: at,
  directives: at,
  // watch
  watch: rl,
  // provide / inject
  provide: dn,
  inject: nl
};
function dn(e, t) {
  return t ? e ? function() {
    return ee(
      M(e) ? e.call(this, this) : e,
      M(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function nl(e, t) {
  return at(Es(e), Es(t));
}
function Es(e) {
  if (P(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function se(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function at(e, t) {
  return e ? ee(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function hn(e, t) {
  return e ? P(e) && P(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ee(
    /* @__PURE__ */ Object.create(null),
    un(e),
    un(t ?? {})
  ) : t;
}
function rl(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = ee(/* @__PURE__ */ Object.create(null), e);
  for (const n in t)
    s[n] = se(e[n], t[n]);
  return s;
}
function mr() {
  return {
    app: null,
    config: {
      isNativeTag: Fn,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let il = 0;
function ll(e, t) {
  return function(n, r = null) {
    M(n) || (n = ee({}, n)), r != null && !L(r) && (r = null);
    const i = mr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const d = i.app = {
      _uid: il++,
      _component: n,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: Ul,
      get config() {
        return i.config;
      },
      set config(a) {
      },
      use(a, ...p) {
        return l.has(a) || (a && M(a.install) ? (l.add(a), a.install(d, ...p)) : M(a) && (l.add(a), a(d, ...p))), d;
      },
      mixin(a) {
        return i.mixins.includes(a) || i.mixins.push(a), d;
      },
      component(a, p) {
        return p ? (i.components[a] = p, d) : i.components[a];
      },
      directive(a, p) {
        return p ? (i.directives[a] = p, d) : i.directives[a];
      },
      mount(a, p, w) {
        if (!c) {
          const C = d._ceVNode || He(n, r);
          return C.appContext = i, w === !0 ? w = "svg" : w === !1 && (w = void 0), e(C, a, w), c = !0, d._container = a, a.__vue_app__ = d, Ys(C.component);
        }
      },
      onUnmount(a) {
        o.push(a);
      },
      unmount() {
        c && (he(
          o,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(a, p) {
        return i.provides[a] = p, d;
      },
      runWithContext(a) {
        const p = st;
        st = d;
        try {
          return a();
        } finally {
          st = p;
        }
      }
    };
    return d;
  };
}
let st = null;
const ol = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${ue(t)}Modifiers`] || e[`${Xe(t)}Modifiers`];
function fl(e, t, ...s) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || V;
  let r = s;
  const i = t.startsWith("update:"), l = i && ol(n, t.slice(7));
  l && (l.trim && (r = s.map((a) => J(a) ? a.trim() : a)), l.number && (r = s.map(qr)));
  let o, c = n[o = ls(t)] || // also try camelCase event handler (#2249)
  n[o = ls(ue(t))];
  !c && i && (c = n[o = ls(Xe(t))]), c && he(
    c,
    e,
    6,
    r
  );
  const d = n[o + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, he(
      d,
      e,
      6,
      r
    );
  }
}
const cl = /* @__PURE__ */ new WeakMap();
function br(e, t, s = !1) {
  const n = s ? cl : t.emitsCache, r = n.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let l = {}, o = !1;
  if (!M(e)) {
    const c = (d) => {
      const a = br(d, t, !0);
      a && (o = !0, ee(l, a));
    };
    !s && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !i && !o ? (L(e) && n.set(e, null), null) : (P(i) ? i.forEach((c) => l[c] = null) : ee(l, i), L(e) && n.set(e, l), l);
}
function ss(e, t) {
  return !e || !zt(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), H(e, t[0].toLowerCase() + t.slice(1)) || H(e, Xe(t)) || H(e, t));
}
function pn(e) {
  const {
    type: t,
    vnode: s,
    proxy: n,
    withProxy: r,
    propsOptions: [i],
    slots: l,
    attrs: o,
    emit: c,
    render: d,
    renderCache: a,
    props: p,
    data: w,
    setupState: C,
    ctx: j,
    inheritAttrs: R
  } = e, G = Wt(e);
  let W, F;
  try {
    if (s.shapeFlag & 4) {
      const O = r || n, z = O;
      W = Ce(
        d.call(
          z,
          O,
          a,
          p,
          C,
          w,
          j
        )
      ), F = o;
    } else {
      const O = t;
      W = Ce(
        O.length > 1 ? O(
          p,
          { attrs: o, slots: l, emit: c }
        ) : O(
          p,
          null
        )
      ), F = t.props ? o : ul(o);
    }
  } catch (O) {
    xt.length = 0, es(O, e, 1), W = He(Ue);
  }
  let B = W;
  if (F && R !== !1) {
    const O = Object.keys(F), { shapeFlag: z } = B;
    O.length && z & 7 && (i && O.some(Xt) && (F = al(
      F,
      i
    )), B = rt(B, F, !1, !0));
  }
  return s.dirs && (B = rt(B, null, !1, !0), B.dirs = B.dirs ? B.dirs.concat(s.dirs) : s.dirs), s.transition && qs(B, s.transition), W = B, Wt(G), W;
}
const ul = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || zt(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, al = (e, t) => {
  const s = {};
  for (const n in e)
    (!Xt(n) || !(n.slice(9) in t)) && (s[n] = e[n]);
  return s;
};
function dl(e, t, s) {
  const { props: n, children: r, component: i } = e, { props: l, children: o, patchFlag: c } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? gn(n, l, d) : !!l;
    if (c & 8) {
      const a = t.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        const w = a[p];
        if (yr(l, n, w) && !ss(d, w))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : n === l ? !1 : n ? l ? gn(n, l, d) : !0 : !!l;
  return !1;
}
function gn(e, t, s) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < n.length; r++) {
    const i = n[r];
    if (yr(t, e, i) && !ss(s, i))
      return !0;
  }
  return !1;
}
function yr(e, t, s) {
  const n = e[s], r = t[s];
  return s === "style" && L(n) && L(r) ? !Hs(n, r) : n !== r;
}
function hl({ vnode: e, parent: t, suspense: s }, n) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = n, e = r), r === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = n);
}
const xr = {}, vr = () => Object.create(xr), Sr = (e) => Object.getPrototypeOf(e) === xr;
function pl(e, t, s, n = !1) {
  const r = {}, i = vr();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), wr(e, t, r, i);
  for (const l in e.propsOptions[0])
    l in r || (r[l] = void 0);
  s ? e.props = n ? r : /* @__PURE__ */ bi(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function gl(e, t, s, n) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: l }
  } = e, o = /* @__PURE__ */ D(r), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const a = e.vnode.dynamicProps;
      for (let p = 0; p < a.length; p++) {
        let w = a[p];
        if (ss(e.emitsOptions, w))
          continue;
        const C = t[w];
        if (c)
          if (H(i, w))
            C !== i[w] && (i[w] = C, d = !0);
          else {
            const j = ue(w);
            r[j] = Os(
              c,
              o,
              j,
              C,
              e,
              !1
            );
          }
        else
          C !== i[w] && (i[w] = C, d = !0);
      }
    }
  } else {
    wr(e, t, r, i) && (d = !0);
    let a;
    for (const p in o)
      (!t || // for camelCase
      !H(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((a = Xe(p)) === p || !H(t, a))) && (c ? s && // for camelCase
      (s[p] !== void 0 || // for kebab-case
      s[a] !== void 0) && (r[p] = Os(
        c,
        o,
        p,
        void 0,
        e,
        !0
      )) : delete r[p]);
    if (i !== o)
      for (const p in i)
        (!t || !H(t, p)) && (delete i[p], d = !0);
  }
  d && De(e.attrs, "set", "");
}
function wr(e, t, s, n) {
  const [r, i] = e.propsOptions;
  let l = !1, o;
  if (t)
    for (let c in t) {
      if (pt(c))
        continue;
      const d = t[c];
      let a;
      r && H(r, a = ue(c)) ? !i || !i.includes(a) ? s[a] = d : (o || (o = {}))[a] = d : ss(e.emitsOptions, c) || (!(c in n) || d !== n[c]) && (n[c] = d, l = !0);
    }
  if (i) {
    const c = /* @__PURE__ */ D(s), d = o || V;
    for (let a = 0; a < i.length; a++) {
      const p = i[a];
      s[p] = Os(
        r,
        c,
        p,
        d[p],
        e,
        !H(d, p)
      );
    }
  }
  return l;
}
function Os(e, t, s, n, r, i) {
  const l = e[s];
  if (l != null) {
    const o = H(l, "default");
    if (o && n === void 0) {
      const c = l.default;
      if (l.type !== Function && !l.skipFactory && M(c)) {
        const { propsDefaults: d } = r;
        if (s in d)
          n = d[s];
        else {
          const a = Pt(r);
          n = d[s] = c.call(
            null,
            t
          ), a();
        }
      } else
        n = c;
      r.ce && r.ce._setProp(s, n);
    }
    l[
      0
      /* shouldCast */
    ] && (i && !o ? n = !1 : l[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === Xe(s)) && (n = !0));
  }
  return n;
}
const _l = /* @__PURE__ */ new WeakMap();
function Cr(e, t, s = !1) {
  const n = s ? _l : t.propsCache, r = n.get(e);
  if (r)
    return r;
  const i = e.props, l = {}, o = [];
  let c = !1;
  if (!M(e)) {
    const a = (p) => {
      c = !0;
      const [w, C] = Cr(p, t, !0);
      ee(l, w), C && o.push(...C);
    };
    !s && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  if (!i && !c)
    return L(e) && n.set(e, ke), ke;
  if (P(i))
    for (let a = 0; a < i.length; a++) {
      const p = ue(i[a]);
      _n(p) && (l[p] = V);
    }
  else if (i)
    for (const a in i) {
      const p = ue(a);
      if (_n(p)) {
        const w = i[a], C = l[p] = P(w) || M(w) ? { type: w } : ee({}, w), j = C.type;
        let R = !1, G = !0;
        if (P(j))
          for (let W = 0; W < j.length; ++W) {
            const F = j[W], B = M(F) && F.name;
            if (B === "Boolean") {
              R = !0;
              break;
            } else B === "String" && (G = !1);
          }
        else
          R = M(j) && j.name === "Boolean";
        C[
          0
          /* shouldCast */
        ] = R, C[
          1
          /* shouldCastTrue */
        ] = G, (R || H(C, "default")) && o.push(p);
      }
    }
  const d = [l, o];
  return L(e) && n.set(e, d), d;
}
function _n(e) {
  return e[0] !== "$" && !pt(e);
}
const Js = (e) => e === "_" || e === "_ctx" || e === "$stable", Gs = (e) => P(e) ? e.map(Ce) : [Ce(e)], ml = (e, t, s) => {
  if (t._n)
    return t;
  const n = Ii((...r) => Gs(t(...r)), s);
  return n._c = !1, n;
}, Tr = (e, t, s) => {
  const n = e._ctx;
  for (const r in e) {
    if (Js(r)) continue;
    const i = e[r];
    if (M(i))
      t[r] = ml(r, i, n);
    else if (i != null) {
      const l = Gs(i);
      t[r] = () => l;
    }
  }
}, Er = (e, t) => {
  const s = Gs(t);
  e.slots.default = () => s;
}, Or = (e, t, s) => {
  for (const n in t)
    (s || !Js(n)) && (e[n] = t[n]);
}, bl = (e, t, s) => {
  const n = e.slots = vr();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (Or(n, t, s), s && $n(n, "_", r, !0)) : Tr(t, n);
  } else t && Er(e, t);
}, yl = (e, t, s) => {
  const { vnode: n, slots: r } = e;
  let i = !0, l = V;
  if (n.shapeFlag & 32) {
    const o = t._;
    o ? s && o === 1 ? i = !1 : Or(r, t, s) : (i = !t.$stable, Tr(t, r)), l = t;
  } else t && (Er(e, t), l = { default: 1 });
  if (i)
    for (const o in r)
      !Js(o) && l[o] == null && delete r[o];
}, ie = Cl;
function xl(e) {
  return vl(e);
}
function vl(e, t) {
  const s = Qt();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: r,
    patchProp: i,
    createElement: l,
    createText: o,
    createComment: c,
    setText: d,
    setElementText: a,
    parentNode: p,
    nextSibling: w,
    setScopeId: C = Oe,
    insertStaticContent: j
  } = e, R = (f, u, h, b = null, m = null, g = null, v = void 0, x = null, y = !!u.dynamicChildren) => {
    if (f === u)
      return;
    f && !ut(f, u) && (b = Dt(f), _e(f, m, g, !0), f = null), u.patchFlag === -2 && (y = !1, u.dynamicChildren = null);
    const { type: _, ref: E, shapeFlag: S } = u;
    switch (_) {
      case ns:
        G(f, u, h, b);
        break;
      case Ue:
        W(f, u, h, b);
        break;
      case _s:
        f == null && F(u, h, b, v);
        break;
      case we:
        Mt(
          f,
          u,
          h,
          b,
          m,
          g,
          v,
          x,
          y
        );
        break;
      default:
        S & 1 ? z(
          f,
          u,
          h,
          b,
          m,
          g,
          v,
          x,
          y
        ) : S & 6 ? It(
          f,
          u,
          h,
          b,
          m,
          g,
          v,
          x,
          y
        ) : (S & 64 || S & 128) && _.process(
          f,
          u,
          h,
          b,
          m,
          g,
          v,
          x,
          y,
          ot
        );
    }
    E != null && m ? mt(E, f && f.ref, g, u || f, !u) : E == null && f && f.ref != null && mt(f.ref, null, g, f, !0);
  }, G = (f, u, h, b) => {
    if (f == null)
      n(
        u.el = o(u.children),
        h,
        b
      );
    else {
      const m = u.el = f.el;
      u.children !== f.children && d(m, u.children);
    }
  }, W = (f, u, h, b) => {
    f == null ? n(
      u.el = c(u.children || ""),
      h,
      b
    ) : u.el = f.el;
  }, F = (f, u, h, b) => {
    [f.el, f.anchor] = j(
      f.children,
      u,
      h,
      b,
      f.el,
      f.anchor
    );
  }, B = ({ el: f, anchor: u }, h, b) => {
    let m;
    for (; f && f !== u; )
      m = w(f), n(f, h, b), f = m;
    n(u, h, b);
  }, O = ({ el: f, anchor: u }) => {
    let h;
    for (; f && f !== u; )
      h = w(f), r(f), f = h;
    r(u);
  }, z = (f, u, h, b, m, g, v, x, y) => {
    if (u.type === "svg" ? v = "svg" : u.type === "math" && (v = "mathml"), f == null)
      pe(
        u,
        h,
        b,
        m,
        g,
        v,
        x,
        y
      );
    else {
      const _ = f.el && f.el._isVueCE ? f.el : null;
      try {
        _ && _._beginPatch(), Rt(
          f,
          u,
          m,
          g,
          v,
          x,
          y
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, pe = (f, u, h, b, m, g, v, x) => {
    let y, _;
    const { props: E, shapeFlag: S, transition: T, dirs: A } = f;
    if (y = f.el = l(
      f.type,
      g,
      E && E.is,
      E
    ), S & 8 ? a(y, f.children) : S & 16 && Le(
      f.children,
      y,
      null,
      b,
      m,
      gs(f, g),
      v,
      x
    ), A && qe(f, null, b, "created"), ge(y, f, f.scopeId, v, b), E) {
      for (const $ in E)
        $ !== "value" && !pt($) && i(y, $, null, E[$], g, b);
      "value" in E && i(y, "value", null, E.value, g), (_ = E.onVnodeBeforeMount) && xe(_, b, f);
    }
    A && qe(f, null, b, "beforeMount");
    const I = Sl(m, T);
    I && T.beforeEnter(y), n(y, u, h), ((_ = E && E.onVnodeMounted) || I || A) && ie(() => {
      try {
        _ && xe(_, b, f), I && T.enter(y), A && qe(f, null, b, "mounted");
      } finally {
      }
    }, m);
  }, ge = (f, u, h, b, m) => {
    if (h && C(f, h), b)
      for (let g = 0; g < b.length; g++)
        C(f, b[g]);
    if (m) {
      let g = m.subTree;
      if (u === g || Mr(g.type) && (g.ssContent === u || g.ssFallback === u)) {
        const v = m.vnode;
        ge(
          f,
          v,
          v.scopeId,
          v.slotScopeIds,
          m.parent
        );
      }
    }
  }, Le = (f, u, h, b, m, g, v, x, y = 0) => {
    for (let _ = y; _ < f.length; _++) {
      const E = f[_] = x ? Fe(f[_]) : Ce(f[_]);
      R(
        null,
        E,
        u,
        h,
        b,
        m,
        g,
        v,
        x
      );
    }
  }, Rt = (f, u, h, b, m, g, v) => {
    const x = u.el = f.el;
    let { patchFlag: y, dynamicChildren: _, dirs: E } = u;
    y |= f.patchFlag & 16;
    const S = f.props || V, T = u.props || V;
    let A;
    if (h && Je(h, !1), (A = T.onVnodeBeforeUpdate) && xe(A, h, u, f), E && qe(u, f, h, "beforeUpdate"), h && Je(h, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    _ && (!f.dynamicChildren || f.dynamicChildren.length !== _.length) && (y = 0, v = !1, _ = null), (S.innerHTML && T.innerHTML == null || S.textContent && T.textContent == null) && a(x, ""), _ ? Ve(
      f.dynamicChildren,
      _,
      x,
      h,
      b,
      gs(u, m),
      g
    ) : v || K(
      f,
      u,
      x,
      null,
      h,
      b,
      gs(u, m),
      g,
      !1
    ), y > 0) {
      if (y & 16)
        it(x, S, T, h, m);
      else if (y & 2 && S.class !== T.class && i(x, "class", null, T.class, m), y & 4 && i(x, "style", S.style, T.style, m), y & 8) {
        const I = u.dynamicProps;
        for (let $ = 0; $ < I.length; $++) {
          const N = I[$], Y = S[N], X = T[N];
          (X !== Y || N === "value") && i(x, N, Y, X, m, h);
        }
      }
      y & 1 && f.children !== u.children && a(x, u.children);
    } else !v && _ == null && it(x, S, T, h, m);
    ((A = T.onVnodeUpdated) || E) && ie(() => {
      A && xe(A, h, u, f), E && qe(u, f, h, "updated");
    }, b);
  }, Ve = (f, u, h, b, m, g, v) => {
    for (let x = 0; x < u.length; x++) {
      const y = f[x], _ = u[x], E = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        y.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (y.type === we || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ut(y, _) || // - In the case of a component, it could contain anything.
        y.shapeFlag & 198) ? p(y.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          h
        )
      );
      R(
        y,
        _,
        E,
        null,
        b,
        m,
        g,
        v,
        !0
      );
    }
  }, it = (f, u, h, b, m) => {
    if (u !== h) {
      if (u !== V)
        for (const g in u)
          !pt(g) && !(g in h) && i(
            f,
            g,
            u[g],
            null,
            m,
            b
          );
      for (const g in h) {
        if (pt(g)) continue;
        const v = h[g], x = u[g];
        v !== x && g !== "value" && i(f, g, x, v, m, b);
      }
      "value" in h && i(f, "value", u.value, h.value, m);
    }
  }, Mt = (f, u, h, b, m, g, v, x, y) => {
    const _ = u.el = f ? f.el : o(""), E = u.anchor = f ? f.anchor : o("");
    let { patchFlag: S, dynamicChildren: T, slotScopeIds: A } = u;
    A && (x = x ? x.concat(A) : A), f == null ? (n(_, h, b), n(E, h, b), Le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      u.children || [],
      h,
      E,
      m,
      g,
      v,
      x,
      y
    )) : S > 0 && S & 64 && T && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === T.length ? (Ve(
      f.dynamicChildren,
      T,
      h,
      m,
      g,
      v,
      x
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (u.key != null || m && u === m.subTree) && Ar(
      f,
      u,
      !0
      /* shallow */
    )) : K(
      f,
      u,
      h,
      E,
      m,
      g,
      v,
      x,
      y
    );
  }, It = (f, u, h, b, m, g, v, x, y) => {
    u.slotScopeIds = x, f == null ? u.shapeFlag & 512 ? m.ctx.activate(
      u,
      h,
      b,
      v,
      y
    ) : rs(
      u,
      h,
      b,
      m,
      g,
      v,
      y
    ) : zs(f, u, y);
  }, rs = (f, u, h, b, m, g, v) => {
    const x = f.component = Fl(
      f,
      b,
      m
    );
    if (dr(f) && (x.ctx.renderer = ot), Hl(x, !1, v), x.asyncDep) {
      if (m && m.registerDep(x, te, v), !f.el) {
        const y = x.subTree = He(Ue);
        W(null, y, u, h), f.placeholder = y.el;
      }
    } else
      te(
        x,
        f,
        u,
        h,
        m,
        g,
        v
      );
  }, zs = (f, u, h) => {
    const b = u.component = f.component;
    if (dl(f, u, h))
      if (b.asyncDep && !b.asyncResolved) {
        q(b, u, h);
        return;
      } else
        b.next = u, b.update();
    else
      u.el = f.el, b.vnode = u;
  }, te = (f, u, h, b, m, g, v) => {
    const x = () => {
      if (f.isMounted) {
        let { next: S, bu: T, u: A, parent: I, vnode: $ } = f;
        {
          const be = Pr(f);
          if (be) {
            S && (S.el = $.el, q(f, S, v)), be.asyncDep.then(() => {
              ie(() => {
                f.isUnmounted || _();
              }, m);
            });
            return;
          }
        }
        let N = S, Y;
        Je(f, !1), S ? (S.el = $.el, q(f, S, v)) : S = $, T && os(T), (Y = S.props && S.props.onVnodeBeforeUpdate) && xe(Y, I, S, $), Je(f, !0);
        const X = pn(f), me = f.subTree;
        f.subTree = X, R(
          me,
          X,
          // parent may have changed if it's in a teleport
          p(me.el),
          // anchor may have changed if it's in a fragment
          Dt(me),
          f,
          m,
          g
        ), S.el = X.el, N === null && hl(f, X.el), A && ie(A, m), (Y = S.props && S.props.onVnodeUpdated) && ie(
          () => xe(Y, I, S, $),
          m
        );
      } else {
        let S;
        const { el: T, props: A } = u, { bm: I, m: $, parent: N, root: Y, type: X } = f, me = bt(u);
        Je(f, !1), I && os(I), !me && (S = A && A.onVnodeBeforeMount) && xe(S, N, u), Je(f, !0);
        {
          Y.ce && Y.ce._hasShadowRoot() && Y.ce._injectChildStyle(
            X,
            f.parent ? f.parent.type : void 0
          );
          const be = f.subTree = pn(f);
          R(
            null,
            be,
            h,
            b,
            f,
            m,
            g
          ), u.el = be.el;
        }
        if ($ && ie($, m), !me && (S = A && A.onVnodeMounted)) {
          const be = u;
          ie(
            () => xe(S, N, be),
            m
          );
        }
        (u.shapeFlag & 256 || N && bt(N.vnode) && N.vnode.shapeFlag & 256) && f.a && ie(f.a, m), f.isMounted = !0, u = h = b = null;
      }
    };
    f.scope.on();
    const y = f.effect = new Bn(x);
    f.scope.off();
    const _ = f.update = y.run.bind(y), E = f.job = y.runIfDirty.bind(y);
    E.i = f, E.id = f.uid, y.scheduler = () => Ws(E), Je(f, !0), _();
  }, q = (f, u, h) => {
    u.component = f;
    const b = f.vnode.props;
    f.vnode = u, f.next = null, gl(f, u.props, b, h), yl(f, u.children, h), Pe(), on(f), Re();
  }, K = (f, u, h, b, m, g, v, x, y = !1) => {
    const _ = f && f.children, E = f ? f.shapeFlag : 0, S = u.children, { patchFlag: T, shapeFlag: A } = u;
    if (T > 0) {
      if (T & 128) {
        Ft(
          _,
          S,
          h,
          b,
          m,
          g,
          v,
          x,
          y
        );
        return;
      } else if (T & 256) {
        Be(
          _,
          S,
          h,
          b,
          m,
          g,
          v,
          x,
          y
        );
        return;
      }
    }
    A & 8 ? (E & 16 && lt(_, m, g), S !== _ && a(h, S)) : E & 16 ? A & 16 ? Ft(
      _,
      S,
      h,
      b,
      m,
      g,
      v,
      x,
      y
    ) : lt(_, m, g, !0) : (E & 8 && a(h, ""), A & 16 && Le(
      S,
      h,
      b,
      m,
      g,
      v,
      x,
      y
    ));
  }, Be = (f, u, h, b, m, g, v, x, y) => {
    f = f || ke, u = u || ke;
    const _ = f.length, E = u.length, S = Math.min(_, E);
    let T;
    for (T = 0; T < S; T++) {
      const A = u[T] = y ? Fe(u[T]) : Ce(u[T]);
      R(
        f[T],
        A,
        h,
        null,
        m,
        g,
        v,
        x,
        y
      );
    }
    _ > E ? lt(
      f,
      m,
      g,
      !0,
      !1,
      S
    ) : Le(
      u,
      h,
      b,
      m,
      g,
      v,
      x,
      y,
      S
    );
  }, Ft = (f, u, h, b, m, g, v, x, y) => {
    let _ = 0;
    const E = u.length;
    let S = f.length - 1, T = E - 1;
    for (; _ <= S && _ <= T; ) {
      const A = f[_], I = u[_] = y ? Fe(u[_]) : Ce(u[_]);
      if (ut(A, I))
        R(
          A,
          I,
          h,
          null,
          m,
          g,
          v,
          x,
          y
        );
      else
        break;
      _++;
    }
    for (; _ <= S && _ <= T; ) {
      const A = f[S], I = u[T] = y ? Fe(u[T]) : Ce(u[T]);
      if (ut(A, I))
        R(
          A,
          I,
          h,
          null,
          m,
          g,
          v,
          x,
          y
        );
      else
        break;
      S--, T--;
    }
    if (_ > S) {
      if (_ <= T) {
        const A = T + 1, I = A < E ? u[A].el : b;
        for (; _ <= T; )
          R(
            null,
            u[_] = y ? Fe(u[_]) : Ce(u[_]),
            h,
            I,
            m,
            g,
            v,
            x,
            y
          ), _++;
      }
    } else if (_ > T)
      for (; _ <= S; )
        _e(f[_], m, g, !0), _++;
    else {
      const A = _, I = _, $ = /* @__PURE__ */ new Map();
      for (_ = I; _ <= T; _++) {
        const oe = u[_] = y ? Fe(u[_]) : Ce(u[_]);
        oe.key != null && $.set(oe.key, _);
      }
      let N, Y = 0;
      const X = T - I + 1;
      let me = !1, be = 0;
      const ft = new Array(X);
      for (_ = 0; _ < X; _++) ft[_] = 0;
      for (_ = A; _ <= S; _++) {
        const oe = f[_];
        if (Y >= X) {
          _e(oe, m, g, !0);
          continue;
        }
        let ye;
        if (oe.key != null)
          ye = $.get(oe.key);
        else
          for (N = I; N <= T; N++)
            if (ft[N - I] === 0 && ut(oe, u[N])) {
              ye = N;
              break;
            }
        ye === void 0 ? _e(oe, m, g, !0) : (ft[ye - I] = _ + 1, ye >= be ? be = ye : me = !0, R(
          oe,
          u[ye],
          h,
          null,
          m,
          g,
          v,
          x,
          y
        ), Y++);
      }
      const Qs = me ? wl(ft) : ke;
      for (N = Qs.length - 1, _ = X - 1; _ >= 0; _--) {
        const oe = I + _, ye = u[oe], ks = u[oe + 1], en = oe + 1 < E ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          ks.el || Rr(ks)
        ) : b;
        ft[_] === 0 ? R(
          null,
          ye,
          h,
          en,
          m,
          g,
          v,
          x,
          y
        ) : me && (N < 0 || _ !== Qs[N] ? We(ye, h, en, 2) : N--);
      }
    }
  }, We = (f, u, h, b, m = null) => {
    const { el: g, type: v, transition: x, children: y, shapeFlag: _ } = f;
    if (_ & 6) {
      We(f.component.subTree, u, h, b);
      return;
    }
    if (_ & 128) {
      f.suspense.move(u, h, b);
      return;
    }
    if (_ & 64) {
      v.move(f, u, h, ot);
      return;
    }
    if (v === we) {
      n(g, u, h);
      for (let S = 0; S < y.length; S++)
        We(y[S], u, h, b);
      n(f.anchor, u, h);
      return;
    }
    if (v === _s) {
      B(f, u, h);
      return;
    }
    if (b !== 2 && _ & 1 && x)
      if (b === 0)
        x.persisted && !g[hs] ? n(g, u, h) : (x.beforeEnter(g), n(g, u, h), ie(() => x.enter(g), m));
      else {
        const { leave: S, delayLeave: T, afterLeave: A } = x, I = () => {
          f.ctx.isUnmounted ? r(g) : n(g, u, h);
        }, $ = () => {
          const N = g._isLeaving || !!g[hs];
          g._isLeaving && g[hs](
            !0
            /* cancelled */
          ), x.persisted && !N ? I() : S(g, () => {
            I(), A && A();
          });
        };
        T ? T(g, I, $) : $();
      }
    else
      n(g, u, h);
  }, _e = (f, u, h, b = !1, m = !1) => {
    const {
      type: g,
      props: v,
      ref: x,
      children: y,
      dynamicChildren: _,
      shapeFlag: E,
      patchFlag: S,
      dirs: T,
      cacheIndex: A,
      memo: I
    } = f;
    if (S === -2 && (m = !1), x != null && (Pe(), mt(x, null, h, f, !0), Re()), A != null && (u.renderCache[A] = void 0), E & 256) {
      u.ctx.deactivate(f);
      return;
    }
    const $ = E & 1 && T, N = !bt(f);
    let Y;
    if (N && (Y = v && v.onVnodeBeforeUnmount) && xe(Y, u, f), E & 6)
      Kr(f.component, h, b);
    else {
      if (E & 128) {
        f.suspense.unmount(h, b);
        return;
      }
      $ && qe(f, null, u, "beforeUnmount"), E & 64 ? f.type.remove(
        f,
        u,
        h,
        ot,
        b
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (g !== we || S > 0 && S & 64) ? lt(
        _,
        u,
        h,
        !1,
        !0
      ) : (g === we && S & 384 || !m && E & 16) && lt(y, u, h), b && Xs(f);
    }
    const X = I != null && A == null;
    (N && (Y = v && v.onVnodeUnmounted) || $ || X) && ie(() => {
      Y && xe(Y, u, f), $ && qe(f, null, u, "unmounted"), X && (f.el = null);
    }, h);
  }, Xs = (f) => {
    const { type: u, el: h, anchor: b, transition: m } = f;
    if (u === we) {
      $r(h, b);
      return;
    }
    if (u === _s) {
      O(f);
      return;
    }
    const g = () => {
      r(h), m && !m.persisted && m.afterLeave && m.afterLeave();
    };
    if (f.shapeFlag & 1 && m && !m.persisted) {
      const { leave: v, delayLeave: x } = m, y = () => v(h, g);
      x ? x(f.el, g, y) : y();
    } else
      g();
  }, $r = (f, u) => {
    let h;
    for (; f !== u; )
      h = w(f), r(f), f = h;
    r(u);
  }, Kr = (f, u, h) => {
    const { bum: b, scope: m, job: g, subTree: v, um: x, m: y, a: _ } = f;
    mn(y), mn(_), b && os(b), m.stop(), g && (g.flags |= 8, _e(v, f, u, h)), x && ie(x, u), ie(() => {
      f.isUnmounted = !0;
    }, u);
  }, lt = (f, u, h, b = !1, m = !1, g = 0) => {
    for (let v = g; v < f.length; v++)
      _e(f[v], u, h, b, m);
  }, Dt = (f) => {
    if (f.shapeFlag & 6)
      return Dt(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const u = w(f.anchor || f.el), h = u && u[Ni];
    return h ? w(h) : u;
  };
  let is = !1;
  const Zs = (f, u, h) => {
    let b;
    f == null ? u._vnode && (_e(u._vnode, null, null, !0), b = u._vnode.component) : R(
      u._vnode || null,
      f,
      u,
      null,
      null,
      null,
      h
    ), u._vnode = f, is || (is = !0, on(b), lr(), is = !1);
  }, ot = {
    p: R,
    um: _e,
    m: We,
    r: Xs,
    mt: rs,
    mc: Le,
    pc: K,
    pbc: Ve,
    n: Dt,
    o: e
  };
  return {
    render: Zs,
    hydrate: void 0,
    createApp: ll(Zs)
  };
}
function gs({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Je({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Sl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ar(e, t, s = !1) {
  const n = e.children, r = t.children;
  if (P(n) && P(r))
    for (let i = 0; i < n.length; i++) {
      const l = n[i];
      let o = r[i];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[i] = Fe(r[i]), o.el = l.el), !s && o.patchFlag !== -2 && Ar(l, o)), o.type === ns && (o.patchFlag === -1 && (o = r[i] = Fe(o)), o.el = l.el), o.type === Ue && !o.el && (o.el = l.el);
    }
}
function wl(e) {
  const t = e.slice(), s = [0];
  let n, r, i, l, o;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const d = e[n];
    if (d !== 0) {
      if (r = s[s.length - 1], e[r] < d) {
        t[n] = r, s.push(n);
        continue;
      }
      for (i = 0, l = s.length - 1; i < l; )
        o = i + l >> 1, e[s[o]] < d ? i = o + 1 : l = o;
      d < e[s[i]] && (i > 0 && (t[n] = s[i - 1]), s[i] = n);
    }
  }
  for (i = s.length, l = s[i - 1]; i-- > 0; )
    s[i] = l, l = t[l];
  return s;
}
function Pr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Pr(t);
}
function mn(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Rr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? Rr(t.subTree) : null;
}
const Mr = (e) => e.__isSuspense;
function Cl(e, t) {
  t && t.pendingBranch ? P(e) ? t.effects.push(...e) : t.effects.push(e) : Mi(e);
}
const we = /* @__PURE__ */ Symbol.for("v-fgt"), ns = /* @__PURE__ */ Symbol.for("v-txt"), Ue = /* @__PURE__ */ Symbol.for("v-cmt"), _s = /* @__PURE__ */ Symbol.for("v-stc"), xt = [];
let fe = null;
function dt(e = !1) {
  xt.push(fe = e ? null : []);
}
function Tl() {
  xt.pop(), fe = xt[xt.length - 1] || null;
}
let Tt = 1;
function bn(e, t = !1) {
  Tt += e, e < 0 && fe && t && (fe.hasOnce = !0);
}
function Ir(e) {
  return e.dynamicChildren = Tt > 0 ? fe || ke : null, Tl(), Tt > 0 && fe && fe.push(e), e;
}
function Lt(e, t, s, n, r, i) {
  return Ir(
    le(
      e,
      t,
      s,
      n,
      r,
      i,
      !0
    )
  );
}
function El(e, t, s, n, r) {
  return Ir(
    He(
      e,
      t,
      s,
      n,
      r,
      !0
    )
  );
}
function Fr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ut(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Dr = ({ key: e }) => e ?? null, Ut = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? J(e) || /* @__PURE__ */ k(e) || M(e) ? { i: Ee, r: e, k: t, f: !!s } : e : null);
function le(e, t = null, s = null, n = 0, r = null, i = e === we ? 0 : 1, l = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Dr(t),
    ref: t && Ut(t),
    scopeId: fr,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Ee
  };
  return o ? (Gt(c, s), i & 128 && e.normalize(c)) : s && (c.shapeFlag |= J(s) ? 8 : 16), Tt > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  fe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && fe.push(c), c;
}
const He = Ol;
function Ol(e, t = null, s = null, n = 0, r = null, i = !1) {
  if ((!e || e === Zi) && (e = Ue), Fr(e)) {
    const o = rt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && Gt(o, s), Tt > 0 && !i && fe && (o.shapeFlag & 6 ? fe[fe.indexOf(e)] = o : fe.push(o)), o.patchFlag = -2, o;
  }
  if ($l(e) && (e = e.__vccOpts), t) {
    t = Al(t);
    let { class: o, style: c } = t;
    o && !J(o) && (t.class = Ds(o)), L(c) && (/* @__PURE__ */ Bs(c) && !P(c) && (c = ee({}, c)), t.style = Fs(c));
  }
  const l = J(e) ? 1 : Mr(e) ? 128 : Li(e) ? 64 : L(e) ? 4 : M(e) ? 2 : 0;
  return le(
    e,
    t,
    s,
    n,
    r,
    l,
    i,
    !0
  );
}
function Al(e) {
  return e ? /* @__PURE__ */ Bs(e) || Sr(e) ? ee({}, e) : e : null;
}
function rt(e, t, s = !1, n = !1) {
  const { props: r, ref: i, patchFlag: l, children: o, transition: c } = e, d = t ? Rl(r || {}, t) : r, a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Dr(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? P(i) ? i.concat(Ut(t)) : [i, Ut(t)] : Ut(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== we ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && rt(e.ssContent),
    ssFallback: e.ssFallback && rt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return c && n && qs(
    a,
    c.clone(a)
  ), a;
}
function Hr(e = " ", t = 0) {
  return He(ns, null, e, t);
}
function Pl(e = "", t = !1) {
  return t ? (dt(), El(Ue, null, e)) : He(Ue, null, e);
}
function Ce(e) {
  return e == null || typeof e == "boolean" ? He(Ue) : P(e) ? He(
    we,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fr(e) ? Fe(e) : He(ns, null, String(e));
}
function Fe(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : rt(e);
}
function Gt(e, t) {
  let s = 0;
  const { shapeFlag: n } = e;
  if (t == null)
    t = null;
  else if (P(t))
    s = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Gt(e, r()), r._c && (r._d = !0));
      return;
    } else {
      s = 32;
      const r = t._;
      !r && !Sr(t) ? t._ctx = Ee : r === 3 && Ee && (Ee.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (M(t)) {
    if (n & 65) {
      Gt(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ee }, s = 32;
  } else
    t = String(t), n & 64 ? (s = 16, t = [Hr(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Rl(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const n = e[s];
    for (const r in n)
      if (r === "class")
        t.class !== n.class && (t.class = Ds([t.class, n.class]));
      else if (r === "style")
        t.style = Fs([t.style, n.style]);
      else if (zt(r)) {
        const i = t[r], l = n[r];
        l && i !== l && !(P(i) && i.includes(l)) ? t[r] = i ? [].concat(i, l) : l : l == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Xt(r) && (t[r] = l);
      } else r !== "" && (t[r] = n[r]);
  }
  return t;
}
function xe(e, t, s, n = null) {
  he(e, t, 7, [
    s,
    n
  ]);
}
const Ml = mr();
let Il = 0;
function Fl(e, t, s) {
  const n = e.type, r = (t ? t.appContext : e.appContext) || Ml, i = {
    uid: Il++,
    vnode: e,
    type: n,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new kr(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Cr(n, r),
    emitsOptions: br(n, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: V,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: V,
    data: V,
    props: V,
    attrs: V,
    slots: V,
    refs: V,
    setupState: V,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = fl.bind(null, i), e.ce && e.ce(i), i;
}
let re = null;
const Dl = () => re || Ee;
let Yt, As;
{
  const e = Qt(), t = (s, n) => {
    let r;
    return (r = e[s]) || (r = e[s] = []), r.push(n), (i) => {
      r.length > 1 ? r.forEach((l) => l(i)) : r[0](i);
    };
  };
  Yt = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => re = s
  ), As = t(
    "__VUE_SSR_SETTERS__",
    (s) => Et = s
  );
}
const Pt = (e) => {
  const t = re;
  return Yt(e), e.scope.on(), () => {
    e.scope.off(), Yt(t);
  };
}, yn = () => {
  re && re.scope.off(), Yt(null);
};
function jr(e) {
  return e.vnode.shapeFlag & 4;
}
let Et = !1;
function Hl(e, t = !1, s = !1) {
  t && As(t);
  const { props: n, children: r } = e.vnode, i = jr(e);
  pl(e, n, i, t), bl(e, r, s || t);
  const l = i ? jl(e, t) : void 0;
  return t && As(!1), l;
}
function jl(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ki);
  const { setup: n } = s;
  if (n) {
    Pe();
    const r = e.setupContext = n.length > 1 ? Ll(e) : null, i = Pt(e), l = At(
      n,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = Hn(l);
    if (Re(), i(), (o || e.sp) && !bt(e) && ar(e), o) {
      if (l.then(yn, yn), t)
        return l.then((c) => {
          xn(e, c);
        }).catch((c) => {
          es(c, e, 0);
        });
      e.asyncDep = l;
    } else
      xn(e, l);
  } else
    Nr(e);
}
function xn(e, t, s) {
  M(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : L(t) && (e.setupState = nr(t)), Nr(e);
}
function Nr(e, t, s) {
  const n = e.type;
  e.render || (e.render = n.render || Oe);
  {
    const r = Pt(e);
    Pe();
    try {
      el(e);
    } finally {
      Re(), r();
    }
  }
}
const Nl = {
  get(e, t) {
    return Q(e, "get", ""), e[t];
  }
};
function Ll(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Nl),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ys(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(nr(yi(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in yt)
        return yt[s](e);
    },
    has(t, s) {
      return s in t || s in yt;
    }
  })) : e.proxy;
}
function $l(e) {
  return M(e) && "__vccOpts" in e;
}
const Kl = (e, t) => /* @__PURE__ */ Ti(e, t, Et), Ul = "3.5.39";
/**
* @vue/runtime-dom v3.5.39
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ps;
const vn = typeof window < "u" && window.trustedTypes;
if (vn)
  try {
    Ps = /* @__PURE__ */ vn.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Lr = Ps ? (e) => Ps.createHTML(e) : (e) => e, Vl = "http://www.w3.org/2000/svg", Bl = "http://www.w3.org/1998/Math/MathML", Ie = typeof document < "u" ? document : null, Sn = Ie && /* @__PURE__ */ Ie.createElement("template"), Wl = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, n) => {
    const r = t === "svg" ? Ie.createElementNS(Vl, e) : t === "mathml" ? Ie.createElementNS(Bl, e) : s ? Ie.createElement(e, { is: s }) : Ie.createElement(e);
    return e === "select" && n && n.multiple != null && r.setAttribute("multiple", n.multiple), r;
  },
  createText: (e) => Ie.createTextNode(e),
  createComment: (e) => Ie.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ie.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, n, r, i) {
    const l = s ? s.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), s), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      Sn.innerHTML = Lr(
        n === "svg" ? `<svg>${e}</svg>` : n === "mathml" ? `<math>${e}</math>` : e
      );
      const o = Sn.content;
      if (n === "svg" || n === "mathml") {
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
      }
      t.insertBefore(o, s);
    }
    return [
      // first
      l ? l.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, ql = /* @__PURE__ */ Symbol("_vtc");
function Jl(e, t, s) {
  const n = e[ql];
  n && (t = (t ? [t, ...n] : [...n]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const wn = /* @__PURE__ */ Symbol("_vod"), Gl = /* @__PURE__ */ Symbol("_vsh"), Yl = /* @__PURE__ */ Symbol(""), zl = /(?:^|;)\s*display\s*:/;
function Xl(e, t, s) {
  const n = e.style, r = J(s);
  let i = !1;
  if (s && !r) {
    if (t)
      if (J(t))
        for (const l of t.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          s[o] == null && ht(n, o, "");
        }
      else
        for (const l in t)
          s[l] == null && ht(n, l, "");
    for (const l in s) {
      l === "display" && (i = !0);
      const o = s[l];
      o != null ? Ql(
        e,
        l,
        !J(t) && t ? t[l] : void 0,
        o
      ) || ht(n, l, o) : ht(n, l, "");
    }
  } else if (r) {
    if (t !== s) {
      const l = n[Yl];
      l && (s += ";" + l), n.cssText = s, i = zl.test(s);
    }
  } else t && e.removeAttribute("style");
  wn in e && (e[wn] = i ? n.display : "", e[Gl] && (n.display = "none"));
}
const Cn = /\s*!important$/;
function ht(e, t, s) {
  if (P(s))
    s.forEach((n) => ht(e, t, n));
  else if (s == null && (s = ""), t.startsWith("--"))
    e.setProperty(t, s);
  else {
    const n = Zl(e, t);
    Cn.test(s) ? e.setProperty(
      Xe(n),
      s.replace(Cn, ""),
      "important"
    ) : e[n] = s;
  }
}
const Tn = ["Webkit", "Moz", "ms"], ms = {};
function Zl(e, t) {
  const s = ms[t];
  if (s)
    return s;
  let n = ue(t);
  if (n !== "filter" && n in e)
    return ms[t] = n;
  n = Ln(n);
  for (let r = 0; r < Tn.length; r++) {
    const i = Tn[r] + n;
    if (i in e)
      return ms[t] = i;
  }
  return t;
}
function Ql(e, t, s, n) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && J(n) && s === n;
}
const En = "http://www.w3.org/1999/xlink";
function On(e, t, s, n, r, i = Zr(t)) {
  n && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(En, t.slice(6, t.length)) : e.setAttributeNS(En, t, s) : s == null || i && !Kn(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : Ae(s) ? String(s) : s
  );
}
function An(e, t, s, n, r) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Lr(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const o = i === "OPTION" ? e.getAttribute("value") || "" : e.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (o !== c || !("_value" in e)) && (e.value = c), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let l = !1;
  if (s === "" || s == null) {
    const o = typeof e[t];
    o === "boolean" ? s = Kn(s) : s == null && o === "string" ? (s = "", l = !0) : o === "number" && (s = 0, l = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  l && e.removeAttribute(r || t);
}
function kl(e, t, s, n) {
  e.addEventListener(t, s, n);
}
function eo(e, t, s, n) {
  e.removeEventListener(t, s, n);
}
const Pn = /* @__PURE__ */ Symbol("_vei");
function to(e, t, s, n, r = null) {
  const i = e[Pn] || (e[Pn] = {}), l = i[t];
  if (n && l)
    l.value = n;
  else {
    const [o, c] = ro(t);
    if (n) {
      const d = i[t] = oo(
        n,
        r
      );
      kl(e, o, d, c);
    } else l && (eo(e, o, l, c), i[t] = void 0);
  }
}
const so = /(Once|Passive|Capture)$/, no = /^on:?(?:Once|Passive|Capture)$/;
function ro(e) {
  let t, s;
  for (; (s = e.match(so)) && !no.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Xe(e.slice(2)), t];
}
let bs = 0;
const io = /* @__PURE__ */ Promise.resolve(), lo = () => bs || (io.then(() => bs = 0), bs = Date.now());
function oo(e, t) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    const r = s.value;
    if (P(r)) {
      const i = n.stopImmediatePropagation;
      n.stopImmediatePropagation = () => {
        i.call(n), n._stopped = !0;
      };
      const l = r.slice(), o = [n];
      for (let c = 0; c < l.length && !n._stopped; c++) {
        const d = l[c];
        d && he(
          d,
          t,
          5,
          o
        );
      }
    } else
      he(
        r,
        t,
        5,
        [n]
      );
  };
  return s.value = e, s.attached = lo(), s;
}
const Rn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fo = (e, t, s, n, r, i) => {
  const l = r === "svg";
  t === "class" ? Jl(e, n, l) : t === "style" ? Xl(e, s, n) : zt(t) ? Xt(t) || to(e, t, s, n, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : co(e, t, n, l)) ? (An(e, t, n), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && On(e, t, n, l, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (uo(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !J(n))) ? An(e, ue(t), n, i, t) : (t === "true-value" ? e._trueValue = n : t === "false-value" && (e._falseValue = n), On(e, t, n, l));
};
function co(e, t, s, n) {
  if (n)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Rn(t) && M(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Rn(t) && J(s) ? !1 : t in e;
}
function uo(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const n = ue(t);
  return Array.isArray(s) ? s.some((r) => ue(r) === n) : Object.keys(s).some((r) => ue(r) === n);
}
const ao = /* @__PURE__ */ ee({ patchProp: fo }, Wl);
let Mn;
function ho() {
  return Mn || (Mn = xl(ao));
}
const po = (...e) => {
  const t = ho().createApp(...e), { mount: s } = t;
  return t.mount = (n) => {
    const r = _o(n);
    if (!r) return;
    const i = t._component;
    !M(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const l = s(r, !1, go(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), l;
  }, t;
};
function go(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function _o(e) {
  return J(e) ? document.querySelector(e) : e;
}
const mo = { style: { "font-size": "12px", color: "#666" } }, bo = {
  border: "1",
  cellpadding: "8"
}, yo = {
  key: 0,
  style: { "font-size": "12px", color: "green" }
}, xo = {
  __name: "EmployeeTable",
  props: {
    token: { type: String, default: "" }
  },
  setup(e) {
    const t = /* @__PURE__ */ ln([
      { name: "Alice Johnson", role: "HR Manager" },
      { name: "Bob Smith", role: "Recruiter" },
      { name: "Carol Lee", role: "Payroll Specialist" }
    ]), s = /* @__PURE__ */ ln(!1);
    function n() {
      window.dispatchEvent(
        new CustomEvent("payroll:completed", {
          detail: { runAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(), amount: "$45,000.00" }
        })
      ), s.value = !0;
    }
    return (r, i) => (dt(), Lt("div", null, [
      i[2] || (i[2] = le("h2", null, "HR - Employees", -1)),
      le("p", mo, [
        i[0] || (i[0] = Hr(" shared auth token from shell: ", -1)),
        le("code", null, $t(e.token), 1)
      ]),
      le("table", bo, [
        i[1] || (i[1] = le("thead", null, [
          le("tr", null, [
            le("th", null, "Name"),
            le("th", null, "Role")
          ])
        ], -1)),
        le("tbody", null, [
          (dt(!0), Lt(we, null, Qi(t.value, (l) => (dt(), Lt("tr", {
            key: l.name
          }, [
            le("td", null, $t(l.name), 1),
            le("td", null, $t(l.role), 1)
          ]))), 128))
        ])
      ]),
      le("button", {
        onClick: n,
        style: { "margin-top": "12px" }
      }, "Run Payroll"),
      s.value ? (dt(), Lt("p", yo, ' Dispatched "payroll:completed" on window. ')) : Pl("", !0)
    ]));
  }
};
let vt = null;
function vo(e, t = {}) {
  vt = po(xo, { token: t.token || "" }), vt.mount(e);
}
function wo() {
  vt && (vt.unmount(), vt = null);
}
const In = document.getElementById("app");
In && vo(In, { token: "standalone-dev-token" });
export {
  vo as mount,
  wo as unmount
};
