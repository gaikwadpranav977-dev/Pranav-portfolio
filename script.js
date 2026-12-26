const S = [...document.querySelectorAll(".sh")],
  st = document.getElementById("st"),
  cl = (x) => Math.max(0, Math.min(1, x)),
  still = matchMedia("(prefers-reduced-motion:reduce)").matches;
let cur = 0;
function tick() {
  const goal = cl(scrollY / (st.offsetHeight - innerHeight)) * (S.length - 0.3);
  cur += (goal - cur) * (still ? 1 : 0.08);
  S.forEach((e, i) => {
    const d = cur - i,
      inn = i ? cl((d + 0.35) / 0.35) : 1,
      out = i < S.length - 1 ? cl((d - 0.65) / 0.35) : 0,
      [a, b] = e.children[0].dataset.z.split(",").map(Number);
    e.style.visibility = d > -0.35 && (d < 1 || i == S.length - 1) ? "visible" : "hidden";
    e.style.opacity = inn;
    e.style.filter = still ? "none" : `blur(${(1 - inn) * 18 + out * 10}px)`;
    e.children[0].style.transform = `scale(${still ? a : a + (b - a) * cl((d + 0.35) / 1.35)})`;
    const t = e.children[1],
      k = cl((d + (i ? 0.1 : 0.6)) / 0.4) * (1 - out);
    t.style.opacity = k;
    const hb = t.querySelector("b");
    if (hb) {
      hb.style.transform = `translateX(${(0.3 - d) * 9}vw)`;
      t.querySelector("img").style.transform = `translateX(-50%) scale(${1 + cl(d + 0.35) * 0.07})`;
    }
    t.querySelector("h1").style.letterSpacing = 0.04 + cl(d + 0.35) * 0.1 + "em";
  });
  requestAnimationFrame(tick);
}
tick();

const q = (a) => [...document.querySelectorAll(a)];
function split(a, re) {
  return q(a)
    .map((p) => {
      const parts = p.textContent.split(re);
      p.textContent = "";
      return parts.map((x) => {
        const e = p.appendChild(document.createElement("span"));
        e.className = "w";
        e.textContent = x;
        return e;
      });
    })
    .flat();
}
const words = split("#about p", /(?<= )/),
  skill = split("#skills p", /, /),
  H = q("h2"),
  P = q("#projects li"),
  R = q("#research li"),
  C = q("#certificates li"),
  E = q("#contact>*");
const at = (e, span = 0.45) => cl((innerHeight - e.getBoundingClientRect().top) / (innerHeight * span));
function fx(e, k, t) {
  e.style.opacity = k;
  e.style.filter = `blur(${(1 - k) * 14}px)`;
  if (t !== undefined) e.style.transform = t;
}
document.querySelectorAll("#certificates li").forEach((l) => {
  const i = new Image();
  i.alt = l.querySelector("h3").textContent + " certificate";
  i.onerror = () => i.remove();
  i.src = l.querySelector("a").getAttribute("href");
  l.prepend(i);
});
const h1 = document.querySelector(".sh h1");
let n = 0;
h1.setAttribute("aria-label", h1.textContent);
const words2 = h1.textContent.split(" ");
h1.textContent = "";
words2.forEach((w, j) => {
  const b = h1.appendChild(document.createElement("span"));
  b.className = "nw";
  [...w].forEach((c) => {
    const e = b.appendChild(document.createElement("span"));
    e.className = "ch";
    e.textContent = c;
    e.style.animationDelay = still ? "0s" : `${0.3 + n * 0.11}s, ${3 + n * 0.09}s`;
    if (still) e.style.animation = "none";
    n++;
  });
  if (j < words2.length - 1) h1.append(" ");
});
function end() {
  if (!still) {
    H.forEach((e) => {
      const k = at(e);
      e.style.clipPath = `inset(${(1 - k) * 50}% 0)`;
      e.style.letterSpacing = 0.35 - 0.3 * k + "em";
    });
    const a = at(document.querySelector("#about p"), 0.75);
    words.forEach((e, i) => fx(e, cl(a * (words.length + 8) - i) * 0.9 + 0.1));
    skill.forEach((e, i) => {
      const k = cl(at(e, 0.6) * 2 - (i % 4) * 0.2);
      fx(e, k, `scale(${2 - k}) translateY(${(1 - k) * 30}px)`);
    });
    [...P, ...R, ...C].forEach((e) => e.style.setProperty("--k", at(e, 0.7).toFixed(3)));
    P.forEach((e, i) => {
      const n = P[i + 1],
        c = n ? cl((innerHeight * 0.75 - n.getBoundingClientRect().top) / (innerHeight * 0.63)) : 0;
      e.style.transform = `scale(${1 - c * 0.1})`;
      e.style.filter = `blur(${c * 6}px) brightness(${1 - c * 0.6})`;
      e.style.clipPath = `inset(0 ${(1 - at(e, 0.6)) * 50}%)`;
    });
    R.forEach((e) => {
      e.style.clipPath = "none";
      e.style.setProperty("--o", at(e, 0.7).toFixed(3));
    });
    C.forEach((e, i) => {
      const k = at(e),
        d = i % 2 ? 1 : -1;
      fx(e, k, `perspective(900px) rotateX(${(1 - k) * -80}deg) rotate(${d * (1 - k) * 9}deg)`);
    });
    const c = at(document.getElementById("contact"), 1);
    E.forEach((e, i) => {
      const k = cl(c * 2 - i * 0.35);
      fx(e, k, `translateY(${(1 - k) * 120}px)`);
    });
  }
  requestAnimationFrame(end);
}
end();

{
  const sec = document.getElementById("skills"),
    box = sec.appendChild(document.createElement("div"));
  box.id = "forge";
  const view = box.appendChild(document.createElement("div"));
  view.className = "fv";
  const all = skill.map((e) => e.textContent),
    pick = (k) => all.filter((n) => k.split("|").includes(n));
  const ch = [
    ["The Languages", pick("Python|C|C++|Java")],
    ["The Web", pick("HTML and CSS|JavaScript")],
    ["The Seeing Mind", pick("AI and ML|NumPy|OpenCV|YOLO detection")],
    ["The Foundations", pick("DSA|object-oriented programming|DBMS|cloud computing|Tkinter")],
    ["All my skills", all],
  ];
  const html = ([t, l], i) =>
    `<div class="pl${i == 4 ? " every" : ""}"><i></i><h4>${t}</h4><div>${l.map((n, j) => `<b style="--j:${j}">${n}</b>`).join("")}</div></div>`;
  const K = ch.map((c, i) => {
    const w = view.appendChild(document.createElement("div"));
    w.className = "kp";
    w.style.zIndex = 9 - i;
    w.innerHTML = i < 4 ? html(c, i) + html(c, i) + "<em></em>" : html(c, i);
    if (i < 4) w.children[1].setAttribute("aria-hidden", "true");
    return w;
  });
  for (let i = 0; i < 34; i++) {
    const e = view.appendChild(document.createElement("s"));
    e.style.cssText = `left:${(i * 29.7) % 100}%;animation-duration:${4 + (i % 5)}s;animation-delay:-${i * 0.43}s`;
  }
  let d = 0;
  (function forge() {
    d +=
      (cl(-box.getBoundingClientRect().top / (box.offsetHeight - innerHeight)) * 4.6 - d) *
      (still ? 1 : 0.09);
    K.forEach((w, i) => {
      const c = i < 4 ? cl((d - i - 0.6) / 0.4) : 0,
        e = cl((d - i + 0.35) / 0.6);
      w.style.visibility = (c < 1 && d > i - 0.4) || i == 0 ? "visible" : "hidden";
      w.querySelectorAll(".pl").forEach((p, h) => {
        p.style.clipPath =
          i == 4
            ? "none"
            : c
              ? h
                ? "polygon(0 68%,100% 32%,100% 100%,0 100%)"
                : "polygon(0 0,100% 0,100% 32%,0 68%)"
              : h
                ? "inset(50% 50%)"
                : "none";
        const v = h ? 1 : -1;
        p.style.transform = `translate(${v * c * c * 60}%,${v * c * c * 35}%) rotate(${v * c * 6}deg)`;
        p.style.opacity = 1 - c * c;
        p.style.setProperty("--e", i ? e : Math.max(e, 0.9));
        p.style.setProperty("--z", 1.25 - 0.25 * cl(d - i + 0.4));
      });
      const m = w.querySelector("em");
      if (m) {
        m.style.opacity = c ? 1 - c : 0;
        m.style.transform = `rotate(${-Math.atan((0.36 * innerHeight) / innerWidth) * 57.3}deg) scaleX(${cl(c * 5)})`;
      }
    });
    requestAnimationFrame(forge);
  })();
}

const RN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
function stage(id, h) {
  const box = document.getElementById(id).appendChild(document.createElement("div"));
  box.className = "cine";
  box.style.height = h + "vh";
  const v = box.appendChild(document.createElement("div"));
  v.className = "cv";
  return [box, v];
}
const prog = (box) => cl(-box.getBoundingClientRect().top / (box.offsetHeight - innerHeight));
{
  const [box, v] = stage("projects", 800),
    G = q("#projects>ul>li"),
    n = G.length;
  v.classList.add("reel");
  v.innerHTML = '<i class="land"></i><div class="strip"></div><b class="bar"></b>';
  const land = v.querySelector(".land"),
    strip = v.querySelector(".strip"),
    bar = v.querySelector(".bar");
  const D = G.map((l, i) => {
    const a = l.querySelector("a"),
      T = l.querySelector("h3").textContent,
      w = strip.appendChild(document.createElement("article"));
    w.innerHTML = `<span>Episode ${RN[i]}</span><img src="shots/${T.replace(/ /g, "-")}.jpg" alt="" onerror="this.remove()"><h3>${T}</h3><p>${l.querySelector("p").textContent}</p>${a ? `<a href="${a.href}" target="_blank" rel="noopener">View on GitHub</a>` : "<em>Coming soon</em>"}`;
    w.addEventListener("focusin", () =>
      scrollTo(
        0,
        scrollY + box.getBoundingClientRect().top + ((box.offsetHeight - innerHeight) * i) / (n - 1),
      ),
    );
    return w;
  });
  let d = 0;
  (function reel() {
    requestAnimationFrame(reel);
    d += (prog(box) * (n - 1) - d) * (still ? 1 : 0.09);
    const step = D[1].offsetLeft - D[0].offsetLeft;
    strip.style.transform = `translateX(${(v.clientWidth - D[0].offsetWidth) / 2 - d * step}px)`;
    land.style.transform = `translateX(${(-d / (n - 1)) * 16}%)`;
    bar.style.width = (d / (n - 1)) * 100 + "%";
    D.forEach((w, i) => {
      const o = Math.min(1, Math.abs(d - i));
      w.style.opacity = 1 - o * 0.65;
      w.style.transform = still
        ? "none"
        : `perspective(1200px) rotateY(${cl((i - d + 1) / 2) * 36 - 18}deg) scale(${1 - o * 0.14})`;
    });
  })();
}
{
  const [box, v] = stage("certificates", 600),
    G = q("#certificates>ul>li"),
    n = G.length;
  v.classList.add("hall");
  v.innerHTML = '<i class="sky"></i><div class="beam"></div><div class="ring"></div><div class="wn"></div>';
  const ring = v.querySelector(".ring"),
    num = v.querySelector(".wn");
  const D = G.map((l, i) => {
    const u = l.querySelector("a").getAttribute("href"),
      T = l.querySelector("h3").textContent,
      w = ring.appendChild(document.createElement("a"));
    w.href = u;
    w.target = "_blank";
    w.rel = "noopener";
    w.innerHTML = `<span class="medal">${RN[i]}</span><img src="${u}" alt="" onerror="this.remove()"><h3>${T}</h3><p>${l.querySelector("p").textContent}</p><em>Open certificate</em>`;
    w.onfocus = () => {
      if (w.matches(":focus-visible"))
        scrollTo(
          0,
          scrollY + box.getBoundingClientRect().top + ((box.offsetHeight - innerHeight) * i) / (n - 1),
        );
    };
    return w;
  });
  let d = 0;
  (function hall() {
    requestAnimationFrame(hall);
    d += (prog(box) * (n - 1) - d) * (still ? 1 : 0.08);
    const R = Math.max(330, Math.min(v.clientWidth * 0.55, 620)),
      A = 360 / n;
    ring.style.transform = `translateZ(${-R}px) rotateY(${-d * A}deg)`;
    D.forEach((w, i) => {
      const o = Math.abs(i - d),
        o2 = Math.min(o, n - o),
        front = o2 < 0.5;
      w.style.transform = `rotateY(${i * A}deg) translateZ(${R}px) scale(${1 + Math.max(0, 1 - o2) * 0.12})`;
      w.style.opacity = Math.max(0.12, 1 - o2 * 0.36);
      w.classList.toggle("on", front);
      w.style.pointerEvents = front ? "auto" : "none";
    });
    num.textContent = `Honour ${RN[Math.round(d)]} of ${RN[n - 1]}`;
  })();
}

R.forEach((e) => {
  const x = document.createElement("i");
  x.className = "vellum";
  e.prepend(x);
});
const QL = q(".line li"),
  line = document.querySelector(".line"),
  gh = document.querySelector(".gh");
(function flow() {
  requestAnimationFrame(flow);
  if (still) return;
  line.style.borderImage = `linear-gradient(#d8b27a ${at(line, 0.8) * 100}%,#0000 0) 1`;
  QL.forEach((e) => {
    const k = at(e, 0.5);
    e.style.opacity = k;
    e.style.transform = `translateX(${(1 - k) * 90}px)`;
  });
  gh.style.clipPath = `circle(${at(gh, 0.7) * 75}% at 50% 50%)`;
})();

document.getElementById("mail").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target,
    out = f.querySelector("output"),
    b = f.querySelector("button"),
    p = Object.fromEntries(new FormData(f));
  p.reply_to = p.from_email;
  b.disabled = true;
  out.textContent = "Sending…";
  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: "service_ra8hu25",
        template_id: "template_ynhxplt",
        user_id: "odPYFigZoUm1XkVI0",
        template_params: p,
      }),
    });
    if (!res.ok) throw 0;
    out.textContent = "Message sent. Thank you.";
    f.reset();
  } catch (x) {
    out.textContent = "The message could not be sent. Please reach me on LinkedIn.";
  }
  b.disabled = false;
});

{
  const SNAP =
      "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000022200202320200000000004000000000004400000210012234x",
    cells = document.querySelector(".cells"),
    months = document.querySelector(".months"),
    M = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  function paint(list) {
    cells.textContent = "";
    months.textContent = "";
    let last = -1,
      col = -9;
    const pad = new Date(list[0].date + "T00:00Z").getUTCDay();
    for (let i = 0; i < pad; i++) cells.appendChild(document.createElement("b")).style.visibility = "hidden";
    list.forEach((c, i) => {
      const t = new Date(c.date + "T00:00Z"),
        w = Math.floor((i + pad) / 7),
        e = cells.appendChild(document.createElement("b"));
      e.className = "l" + c.level;
      e.title = (c.count == null ? "" : c.count + " contributions on ") + c.date;
      e.style.setProperty("--w", w);
      if (t.getUTCMonth() !== last && w - col > 2) {
        last = t.getUTCMonth();
        col = w;
        const m = months.appendChild(document.createElement("span"));
        m.textContent = M[last];
        m.style.gridColumnStart = w + 1;
      }
    });
  }
  const start = Date.UTC(2025, 11, 21);
  paint(
    [...SNAP]
      .filter((x) => x !== "x")
      .map((l, i) => ({
        date: new Date(start + i * 864e5).toISOString().slice(0, 10),
        level: +l,
        count: null,
      })),
  );
  async function live() {
    try {
      const res = await fetch("https://github-contributions-api.jogruber.de/v4/gaikwadpranav977-dev?y=last", {
        cache: "no-store",
      });
      if (!res.ok) return;
      const j = await res.json();
      paint(j.contributions);
      document.getElementById("ghn").textContent = `${j.total.lastYear} contributions in the last year`;
      document.getElementById("ghs").textContent = "Live from GitHub";
    } catch (e) {}
  }
  live();
  setInterval(live, 36e5);
}
