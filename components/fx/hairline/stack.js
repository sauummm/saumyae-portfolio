/**
 * Stack: three rounded slabs, one product built end to end: data at the
 * bottom, the API above it, the interface on top. At rest they hover a little
 * apart, uneven, with one bright dot on the screen of the top slab. The slab
 * under the pointer brightens and everything above it lifts away, staggered
 * outwards from it, so the slab's own face shows: rows of records, two ports,
 * a screen. The slider is the lift, in world units.
 *
 * The pattern: discrete items at different heights. Each slab is hit-tested
 * on its own resting top (rule 01), so a slab lifting away cannot flip the
 * choice.
 */
import HL from './kernel.js';

const {
  Cam, clamp, facing, fit, poly, proj, prism, rings, rrect, unproj,
  tset, tval, tdone, tween, disposer, flatDot, mk, place, pointer, register,
} = HL;

const W = 96, D = 96, T = 9, R = 10, B = 1.6;
// Rest pose: each slab's base height and a small drift toward the viewer, uneven on purpose.
const REST = [{ z: 0, dx: 0, dy: 0 }, { z: 24, dx: 3, dy: -2 }, { z: 52, dx: 7, dy: 1 }];
const NAMES = ["data", "api", "ui"];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = value;

  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, 0, 0], [W + 10, D + 6, 0], [0, D, 0], [W, 0, 0], [7, 1, 52 + T + 36], [W + 10, D + 6, 52 + T + 36]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const slabs = REST.map((rp, i) => {
    const grp = mk("g", {}, g);
    const s = { i, rp, grp, sil: mk("path", { class: "sil" }, grp), cr: mk("path", { class: "nf lo" }, grp), marks: [], dots: [], z: tween(rp.z), drawn: null };
    if (i === 0) {
      // data: three rows of records near the front edge
      for (let k = 0; k < 3; k++) s.marks.push({ el: mk("path", { class: "nf lo" }, grp), ring: rrect(14, 60 + k * 9, W - 30, 64 + k * 9, 2, 3) });
    } else if (i === 1) {
      // api: two ports set into the top
      s.marks.push({ el: mk("path", { class: "nf" }, grp), ring: rrect(16, 62, 40, 80, 4, 4) });
      s.marks.push({ el: mk("path", { class: "nf" }, grp), ring: rrect(48, 62, 72, 80, 4, 4) });
    } else {
      // ui: a screen inset in the top, and the one bright dot at rest
      s.marks.push({ el: mk("path", { class: "nf" }, grp), ring: rrect(12, 12, W - 12, D - 12, 6, 5) });
      s.marks.push({ el: mk("path", { class: "nf lo" }, grp), ring: rrect(22, 24, W - 22, 30, 2, 3) });
      s.dots.push(flatDot(grp, C, 2.4, "dot"));
    }
    return s;
  });

  function draw(s, z) {
    const k = Math.round(z * 100) / 100;
    if (s.drawn === k) return;
    s.drawn = k;
    const { dx, dy } = s.rp;
    const [ring, inner] = rings(dx, dy, dx + W, dy + D, R, B);
    const p = prism(P, front, ring, inner, k, k + T);
    s.sil.setAttribute("d", p.sil);
    s.cr.setAttribute("d", p.crease);
    for (const m of s.marks) m.el.setAttribute("d", poly(m.ring.map((q) => P(q.u + dx, q.v + dy, k + T))));
    for (const d of s.dots) place(d, P(dx + W - 30, dy + D - 26, k + T));
  }

  /** The slab whose resting top holds the pointer, nearest its middle; -1 off all of them. */
  function hit([sx, sy]) {
    let best = -1, bd = Infinity;
    for (const s of slabs) {
      const [x, y] = unproj(C, sx, sy, s.rp.z + T);
      const u = x - s.rp.dx - W / 2, v = y - s.rp.dy - D / 2;
      if (Math.abs(u) > W / 2 + 4 || Math.abs(v) > D / 2 + 4) continue;
      const dd = u * u + v * v;
      if (dd < bd) { bd = dd; best = s.i; }
    }
    return best;
  }

  const L = register(stage, (_dt, now) => {
    let moving = false;
    for (const s of slabs) { draw(s, tval(s.z, now)); if (!tdone(s.z, now)) moving = true; }
    return moving;
  });
  bag.add(L.unregister);

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    for (const s of slabs) {
      const l = clamp(lift, 0, 36), up = a < 0 ? 0 : s.i > a ? l : s.i === a ? l * 0.35 : 0;
      tset(s.z, s.rp.z + up, now, Math.abs(s.i - from) * 45);
      s.sil.classList.toggle("hi", s.i === a);
    }
    slabs[2].dots[0].setAttribute("class", a < 0 ? "dot" : "dot m");
    read.textContent = a < 0 ? "rest" : NAMES[a];
    L.wake();
  }

  for (const s of slabs) draw(s, s.rp.z);
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { lift = v; if (act >= 0) { const a = act; act = -1; setActive(a); } },
    destroy: bag.dispose,
  };
}

const figure = {
  name: "stack",
  means: "Data, API and interface stacked as one product: the layer under the pointer lifts everything above it away.",
  rules: [1, 2, 5, 10],
  range: [12, 24, 36],
  tour: [[200, 250], [205, 200], [210, 120], null],
  mount,
};

export default figure;
