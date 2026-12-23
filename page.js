/* The page asks how much time you have, shows what fits, and sizes the type to fill one screen.
   The curve above the choices is that measurement: time across, type size up. */
(() => {
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const [main, dial, curve, knob, skip, note, screenProbe] =
    ["text", "dial", "curve", "knob", "skip", "note", "screen"].map($);
  const path = curve.querySelector("path");
  const radios = [...dial.elements.time];
  const passages = [...main.querySelectorAll("[data-at]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const HASHES = ["5s", "20s", "1m", "2m"];
  const SECONDS = [5, 20, 60, 120];
  const GROUNDS = ["#ffd83d", "#ffe26b", "#ffec9e", "#fff6cf"]; // Same values as page.css.
  const SMALLEST = 16; // Below this the page scrolls instead of shrinking the words.
  const LARGEST = 280;

  let stop = Math.max(HASHES.indexOf(location.hash.slice(1)), 0) + 1;
  let sizes = [];
  let scrolls = [];
  let chosen = false;
  let since = performance.now();
  let away = 0;
  let running = [];

  /* ---------- fitting ---------- */

  function show(value) {
    root.dataset.stop = value;
    delete root.dataset.scrolls;
    for (const passage of passages) passage.hidden = Number(passage.dataset.at) > value;
    renderSkipped(value);
  }

  function fits(size, room) {
    main.style.setProperty("--size", `${size}px`);
    return main.scrollHeight <= room && main.scrollWidth <= main.clientWidth;
  }

  function measure(value) {
    show(value);
    const below = skip.offsetHeight + parseFloat(getComputedStyle(skip).marginBottom);
    const room = screenProbe.offsetHeight - main.offsetTop - dial.offsetHeight - below;
    let low = SMALLEST;
    let high = LARGEST;
    main.style.flex = "none";
    while (high - low > 0.5) {
      const middle = (low + high) / 2;
      if (fits(middle, room)) low = middle;
      else high = middle;
    }
    scrolls[value - 1] = !fits(low, room);
    main.style.flex = "";
    return low;
  }

  function layout() {
    settle();
    sizes = radios.map((_, index) => measure(index + 1));
    drawCurve();
    apply();
  }

  function apply() {
    show(stop);
    if (scrolls[stop - 1]) root.dataset.scrolls = "";
    main.style.setProperty("--size", `${sizes[stop - 1]}px`);
    radios[stop - 1].checked = true;
    document.querySelector("meta[name=theme-color]").content = GROUNDS[stop - 1];
  }

  /* ---------- the curve ---------- */

  let distances = [];

  function drawCurve() {
    const width = curve.clientWidth;
    const height = curve.clientHeight;
    const top = knob.offsetHeight / 2;
    const points = sizes.map((size, index) => ({
      x: (width * (index + 0.5)) / sizes.length,
      y: top + (height - top) * (1 - size / Math.max(...sizes)),
    }));
    const line = smooth([{ x: 0, y: points[0].y - top }, ...points, { x: width, y: points.at(-1).y }]);
    path.setAttribute("d", line);
    const length = path.getTotalLength();
    distances = points.map((point) => {
      let low = 0;
      let high = length;
      while (high - low > 0.25) {
        const middle = (low + high) / 2;
        if (path.getPointAtLength(middle).x < point.x) low = middle;
        else high = middle;
      }
      return low;
    });
    knob.style.offsetPath = `path("${line}")`;
    path.setAttribute("d", `${line} V${height + 1} H0 Z`);
    moveKnob();
  }

  /* A line through every point that never dips below the lower of two neighbors. */
  function smooth(points) {
    const slopes = points.slice(1).map((b, i) => (b.y - points[i].y) / (b.x - points[i].x));
    const tangents = points.map((_, i) => {
      if (i === 0) return slopes[0];
      if (i === slopes.length) return slopes[i - 1];
      const [a, b] = [slopes[i - 1], slopes[i]];
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    });
    return points.slice(1).reduce((line, b, i) => {
      const a = points[i];
      const third = (b.x - a.x) / 3;
      return `${line} C${a.x + third} ${a.y + tangents[i] * third} ${b.x - third} ${b.y - tangents[i + 1] * third} ${b.x} ${b.y}`;
    }, `M${points[0].x} ${points[0].y}`);
  }

  function moveKnob() {
    knob.style.offsetDistance = `${distances[stop - 1]}px`;
  }

  /* ---------- what you skip ---------- */

  function renderSkipped(value) {
    const skipped = passages.filter((passage) => Number(passage.dataset.at) > value);
    if (!skipped.length) {
      skip.replaceChildren("That’s everything here. For anything else, ", link("email me", "mailto:hey@ggasbarri.com"), ".");
      return;
    }
    /* Name what the next stop adds and count the rest, so the list stays one or two lines. */
    const next = skipped.filter((passage) => Number(passage.dataset.at) === value + 1).slice(0, 4);
    const parts = next.flatMap((passage, index) => [index ? ", " : "", button(passage)]);
    const more = skipped.length - next.length;
    skip.replaceChildren("You’re skipping ", ...parts, more ? ` and ${more} more.` : ".");
  }

  function link(label, href) {
    return Object.assign(document.createElement("a"), { href, textContent: label });
  }

  function button(passage) {
    const element = Object.assign(document.createElement("button"), { type: "button", textContent: passage.dataset.name });
    element.addEventListener("click", () => {
      choose(Number(passage.dataset.at), { goTo: passage, back: true });
      passage.tabIndex = -1;
      passage.focus({ preventScroll: true });
    });
    return element;
  }

  /* ---------- moving the words ---------- */

  function wrapWords() {
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, (node) =>
      node.data.trim() && !node.parentElement.closest("[hidden], .w") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const pieces = node.data.split(/(\s+)/).filter(Boolean).map((piece) => {
        if (!piece.trim()) return piece;
        return Object.assign(document.createElement("span"), { className: "w", textContent: piece });
      });
      node.replaceWith(...pieces);
    }
  }

  /* Whole text goes back after each move, so screen readers and selection never meet split words. */
  function settle() {
    for (const animation of running) animation.cancel();
    running = [];
    for (const word of main.querySelectorAll(".w")) {
      const parent = word.parentNode;
      word.replaceWith(word.textContent);
      parent.normalize();
    }
  }

  const pieces = () => [...main.querySelectorAll(".w, .lede img")];

  function glide(change) {
    settle();
    if (calm.matches || !main.animate) return change();

    wrapWords();
    const before = new Map(pieces().map((piece) => [piece, piece.getBoundingClientRect()]));
    const sizeOf = (piece) => parseFloat(getComputedStyle(piece.closest("p, h2, dt, dd")).fontSize);
    const sizeBefore = new Map([...before.keys()].map((piece) => [piece, sizeOf(piece)]));
    change();
    wrapWords();

    const moves = pieces().map((piece) => {
      const from = before.get(piece);
      const to = piece.getBoundingClientRect();
      return from?.width && to.width
        ? { piece, x: from.left - to.left, y: from.top - to.top, scale: sizeBefore.get(piece) / sizeOf(piece) }
        : { piece };
    });
    const arrivals = moves.filter((move) => !move.scale).length;
    let arrival = 0;
    const timing = { duration: 620, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" };
    running = moves.map(({ piece, x, y, scale }) => scale
      ? piece.animate([{ transform: `translate(${x}px, ${y}px) scale(${scale})` }, { transform: "none" }], timing)
      : piece.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 260 + (arrival++ / arrivals) * 420, fill: "backwards" }));
    const batch = running;
    Promise.all(batch.map((animation) => animation.finished)).then(() => { if (batch === running) settle(); }, () => {});
  }

  /* ---------- choosing ---------- */

  function choose(value, { goTo, back = false, fromHistory = false } = {}) {
    if (value === stop) return;
    const stayed = Math.round((performance.now() - since - away) / 1000);
    const said = SECONDS[stop - 1];
    note.textContent = chosen && stayed > said ? `You said ${radios[stop - 1].parentElement.textContent.trim()} and stayed ${duration(stayed)}.` : "";
    since = performance.now();
    away = 0;
    chosen = true;
    stop = value;
    /* Scroll before the new places are measured, or the words fly to where they no longer are. */
    glide(() => {
      apply();
      if (goTo) goTo.scrollIntoView({ block: "start" });
      else scrollTo(0, 0);
    });
    moveKnob();
    if (!fromHistory) history[back ? "pushState" : "replaceState"](null, "", `#${HASHES[stop - 1]}`);
  }

  const duration = (seconds) => seconds < 120 ? `${seconds} seconds` : `${Math.round(seconds / 60)} minutes`;

  dial.addEventListener("change", (event) => choose(Number(event.target.value)));
  dial.addEventListener("submit", (event) => event.preventDefault());

  /* Dragging along the dial picks the nearest stop. */
  let dragging = false;
  dial.addEventListener("pointerdown", (event) => { dragging = !event.target.closest("button, a"); });
  addEventListener("pointerup", () => { dragging = false; });
  addEventListener("pointercancel", () => { dragging = false; });
  addEventListener("pointermove", (event) => {
    if (!dragging || !event.buttons) return;
    choose(Math.min(Math.max(Math.ceil((event.clientX / innerWidth) * radios.length), 1), radios.length));
  });

  /* Back and Forward, and a link typed into the address bar. No hash is the first stop. */
  addEventListener("popstate", () => {
    choose(Math.max(HASHES.indexOf(location.hash.slice(1)), 0) + 1, { fromHistory: true });
  });

  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hiddenAt = performance.now();
    else if (hiddenAt) away += performance.now() - hiddenAt;
  });

  /* ---------- start ---------- */

  dial.hidden = skip.hidden = false;
  const start = () => {
    layout();
    requestAnimationFrame(() => { root.dataset.ready = ""; });
    let last = `${innerWidth} ${screenProbe.offsetHeight}`;
    addEventListener("resize", () => {
      const now = `${innerWidth} ${screenProbe.offsetHeight}`;
      if (now === last) return;
      last = now;
      layout();
    });
  };
  const font = document.fonts.load("800 1em Archivo");
  Promise.race([font, new Promise((done) => setTimeout(done, 900))]).then(start, start);
  font.then(() => { if (sizes.length) layout(); }, () => {});
})();
