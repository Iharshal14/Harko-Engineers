/* HARKO ENGINEERS - slideshow, menu, animations, quote page, WhatsApp form */

let i = 0;
const D = [...dots.children];
const mark = (k) => {
  i = k;
  D.forEach((d, n) => d.setAttribute("aria-current", n === k));
  [...tr.children].forEach((m, n) => m.classList.toggle("on", n === k));
};
const go = (k) => mark(k);
let sx = 0;
const hz = document.querySelector(".hero");
hz.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
  passive: true,
});
hz.addEventListener(
  "touchend",
  (e) => {
    const d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 50) go((i + (d < 0 ? 1 : 2)) % 3);
  },
  { passive: true },
);
D.forEach((d, n) => (d.onclick = () => go(n)));
mark(0);
if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
  setInterval(() => {
    go((i + 1) % 3);
  }, 5000);
const msg = () => {
  const d = new FormData(f);
  wa.href =
    "https://wa.me/919922449313?text=" +
    encodeURIComponent(
      `Enquiry from ${d.get("n")}\nCompany: ${d.get("c")}\nPhone: ${d.get("p")}\nEmail: ${d.get("e")}\nService: ${d.get("s") === "Other" ? d.get("o") : d.get("s")}\nRequirement: ${d.get("r")}`,
    );
};
f.addEventListener("input", msg);
f.addEventListener("change", msg);
f.onsubmit = (e) => e.preventDefault();
wa.addEventListener("click", (e) => {
  if (!f.reportValidity()) {
    e.preventDefault();
    return;
  }
  msg();
});
const dd = mn.cloneNode(true);
dd.id = "dd";
mn.parentNode.appendChild(dd);
mb.onclick = () =>
  mb.setAttribute("aria-expanded", mn.classList.toggle("open"));
mn.onclick = dd.onclick = () => {
  mn.classList.remove("open");
  dd.classList.remove("open");
  mb.setAttribute("aria-expanded", false);
};
const H = document.querySelector(".hero h1"),
  P = document.querySelector(".hero .txt p"),
  still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const T = [
  [H.textContent, P.textContent],
  [
    "Custom engineering, from concept to commissioning",
    "Design, fabrication, assembly, testing and installation handled by one team.",
  ],
  [
    "Solutions that lift shop floor productivity",
    "We build around your process, space limits and cycle-time targets to reduce manual effort.",
  ],
];
const rise = (el, delay = 0) => {
  const big = innerWidth > 1000;
  if (!still)
    el.animate(
      [
        {
          opacity: 0,
          transform: big ? "translateY(110px) scale(.85)" : "translateY(40px)",
        },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: big ? 1100 : 700,
        delay: big ? delay * 1.8 : delay,
        easing: "cubic-bezier(.2,1.35,.4,1)",
        fill: "backwards",
      },
    );
};
let cur = 0;
new MutationObserver(() => {
  const k = [...dots.children].findIndex(
    (d) => d.getAttribute("aria-current") === "true",
  );
  if (k < 0 || k === cur) return;
  cur = k;
  H.textContent = T[k][0];
  P.textContent = T[k][1];
  rise(H);
  rise(P, 150);
}).observe(dots, { subtree: true, attributes: true });
const io = new IntersectionObserver(
  (es) =>
    es
      .filter((e) => e.isIntersecting)
      .forEach((e, n) => {
        e.target.style.opacity = "";
        rise(e.target, n * 90);
        io.unobserve(e.target);
      }),
  { threshold: 0.15 },
);
document
  .querySelectorAll(
    "section h2,.list>div,ol li,.why>div,.about img,.about li,#contact form,#contact dl",
  )
  .forEach((el) => {
    if (!still) el.style.opacity = 0;
    io.observe(el);
  });
const box = document.querySelector(".proj"),
  pin = projects.firstElementChild;
let top0 = 0,
  extra = 0;
const slide = (() => {
  let pos = 0,
    run = 0;
  const step = () => {
    const r = projects.getBoundingClientRect(),
      p = Math.min(
        1,
        Math.max(
          0,
          (innerHeight * 0.5 - (r.top + r.height / 2)) / (innerHeight * 0.4),
        ),
      ),
      goal =
        Math.min(
          1,
          Math.max(
            0,
            (top0 - r.top - innerHeight * 0.2) /
              ((box.scrollWidth - box.clientWidth) * 1.8 || 1),
          ),
        ) *
        (box.scrollWidth - box.clientWidth);
    pos += (goal - pos) * 0.2;
    if (Math.abs(goal - pos) < 1) pos = goal;
    box.scrollLeft = pos;
    run = pos === goal ? 0 : requestAnimationFrame(step);
  };
  return () => {
    if (!run) run = requestAnimationFrame(step);
  };
})();
const size = () => {
  const ph = pin.offsetHeight,
    head = document.querySelector("header").offsetHeight;
  const fits = ph <= innerHeight - head;
  extra = box.scrollWidth - box.clientWidth;
  top0 = fits
    ? Math.max(head, (innerHeight + head - ph) / 2)
    : innerHeight - ph;
  pin.style.position = "sticky";
  pin.style.top = top0 + "px";
  projects.style.height =
    ph + 40 + extra * 1.8 + (extra ? innerHeight * 1.1 : 0) + "px";
  slide();
};
addEventListener("scroll", slide, { passive: true });
addEventListener("resize", size);
addEventListener("load", size);
size();
const route = () => {
  const q = location.hash === "#contact";
  document.body.classList.toggle("q", q);
  requestAnimationFrame(() => {
    if (q) {
      scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    size();
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 60);
  });
};
addEventListener("hashchange", route);
route();
document
  .querySelector(".fg>div")
  .prepend(document.querySelector("header .brand img").cloneNode());
document
  .querySelector("header .w")
  .insertAdjacentHTML(
    "beforeend",
    '<a id="hm" class="b" href="#home">Home</a>',
  );
projects.insertAdjacentHTML("afterbegin", '<div id="pbg"><i></i></div>');
size();
new ResizeObserver(() => size()).observe(projects.querySelector(":scope>.w"));
addEventListener(
  "scroll",
  () => {
    if (mn.classList.contains("open")) {
      mn.classList.remove("open");
      mb.setAttribute("aria-expanded", false);
    }
  },
  { passive: true },
);
(() => {
  const s = f.querySelector("[name=s]");
  f.querySelector("[name=c]").parentNode.insertAdjacentHTML(
    "afterend",
    '<label>Phone number<input name="p" type="tel" autocomplete="tel" required></label><label>Email address<input name="e" type="email" autocomplete="email" required></label>',
  );
  if (![...s.options].some((o) => o.text === "Other"))
    s.add(new Option("Other"));
  s.insertAdjacentHTML(
    "afterbegin",
    '<option value="" disabled>Select</option>',
  );
  s.required = true;
  s.value = "";
  s.parentNode.insertAdjacentHTML(
    "afterend",
    '<label id="ol" hidden>Tell us the service you need<input name="o"></label>',
  );
  const ol = document.getElementById("ol");
  s.addEventListener("change", () => {
    const on = s.value === "Other";
    ol.hidden = !on;
    ol.firstElementChild.required = on;
  });
})();
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || document.body.classList.contains("q")) return;
  const id = a.getAttribute("href").slice(1),
    el = id !== "contact" && document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
});
(() => {
  const b = document.querySelector(".fg>div:last-child"),
    w = document.createElement("div");
  w.className = "adr";
  b.append(w);
  w.append(...b.querySelectorAll(".ci.wide,a.dir"));
})();
