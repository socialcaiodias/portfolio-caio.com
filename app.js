(function () {
  const numeros = window.NUMEROS || [];
  const clientes = window.CLIENTES || [];
  const trabalhos = window.TRABALHOS || [];
  const palette = ["#2B3AF2", "#151413", "#B5654A", "#5B7C99", "#C8A27A", "#3D5A40"];

  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // showreel
  if (window.SHOWREEL) {
    document.getElementById("showreel").innerHTML =
      `<video src="${esc(window.SHOWREEL)}" autoplay muted loop playsinline poster="img/foto2.jpg"></video>`;
  }

  // números
  document.getElementById("numeros").innerHTML = numeros.map((n) => {
    const v = n.v === "auto" ? String(clientes.length) : n.v;
    return `<div><b>${esc(v)}</b><span>${esc(n.l)}</span></div>`;
  }).join("");

  // clientes (lista duplicada para o loop do marquee)
  const names = clientes.map((c) => `<span>${esc(c)}</span>`).join("");
  document.getElementById("clientes").innerHTML = names + names;

  // trabalhos
  const grid = document.getElementById("grid");
  grid.innerHTML = trabalhos.map((t, i) => {
    const media = t.video
      ? `<video src="${esc(t.video)}" ${t.capa ? `poster="${esc(t.capa)}"` : ""} muted loop playsinline preload="metadata"></video>`
      : t.capa
        ? `<img src="${esc(t.capa)}" alt="" loading="lazy">`
        : `<div class="ph" style="--c:${palette[i % palette.length]}"><span>${esc(t.cliente)}</span></div>`;
    return `
      <article class="work${t.destaque ? " is-big" : ""}${t.horizontal ? " is-wide" : ""}" data-tipo="${esc(t.tipo)}" ${t.video ? `data-video="${esc(t.video)}" tabindex="0" role="button"` : ""} ${t.capa ? `style="--capa:url('${esc(t.capa)}')"` : ""}>
        ${media}
        ${t.metrica ? `<span class="badge">▶ ${esc(t.metrica)}</span>` : ""}
        ${t.video ? `<span class="play" aria-hidden="true">▶</span>` : `<span class="soon">Vídeo em breve</span>`}
        <div class="work-info">
          <span class="label">${esc(t.formato)}</span>
          <h3>${esc(t.titulo)}</h3>
        </div>
      </article>`;
  }).join("") + `<p class="grid-empty" hidden>Nenhuma peça nessa categoria ainda.</p>`;

  const works = [...grid.querySelectorAll(".work")];

  // toca sem som ao passar o mouse; no celular, toca quando aparece na tela
  const hoverable = matchMedia("(hover: hover)").matches;
  works.forEach((w) => {
    const v = w.querySelector("video");
    if (!v) return;
    if (hoverable) {
      w.addEventListener("mouseenter", () => v.play().catch(() => {}));
      w.addEventListener("mouseleave", () => v.load()); // volta para a capa
    }
  });
  if (!hoverable && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target.querySelector("video");
        if (!v) return;
        e.isIntersecting ? v.play().catch(() => {}) : v.pause();
      });
    }, { threshold: 0.6 });
    works.forEach((w) => io.observe(w));
  }

  // player com som
  const dlg = document.getElementById("player");
  const pv = dlg.querySelector("video");
  const cap = dlg.querySelector(".player-cap");
  function open(w) {
    pv.src = w.dataset.video;
    dlg.classList.toggle("is-wide", w.classList.contains("is-wide"));
    cap.textContent = w.querySelector("h3").textContent + " · " + w.querySelector(".label").textContent;
    dlg.showModal();
    pv.play().catch(() => {});
  }
  function close() { pv.pause(); pv.removeAttribute("src"); pv.load(); dlg.close(); }
  works.forEach((w) => {
    if (!w.dataset.video) return;
    w.addEventListener("click", () => open(w));
    w.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(w); } });
  });
  dlg.querySelector(".player-close").addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });

  // filtros (gerados a partir dos tipos; somem se só houver um tipo)
  const tipos = [...new Set(trabalhos.map((t) => t.tipo).filter(Boolean))];
  const filters = document.getElementById("filters");
  if (tipos.length > 1) {
    filters.innerHTML = [`<button class="chip is-active" data-filter="todos">Todos</button>`]
      .concat(tipos.map((t) => `<button class="chip" data-filter="${esc(t)}">${esc(t)}</button>`)).join("");
  } else {
    filters.hidden = true;
  }
  const chips = filters.querySelectorAll(".chip");
  const empty = grid.querySelector(".grid-empty");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("is-active", c === chip));
      const f = chip.dataset.filter;
      let shown = 0;
      works.forEach((w) => {
        const ok = f === "todos" || w.dataset.tipo === f;
        w.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown > 0;
    });
  });
})();
