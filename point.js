// Point Anjos (Piúma): status, monte seu cascão e galeria
(function () {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function confete(x, y) {
    if (reduz) return;
    ["✨","🍦","☁️","💛","🪽","⭐","✨","🍦","💛"].forEach((e, i) => {
      const s = document.createElement("span"); s.className = "conf"; s.textContent = e;
      const a = (Math.PI * 2 * i) / 9 + Math.random(), d = 70 + Math.random() * 90;
      s.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;--r:${(Math.random() - .5) * 120}deg`;
      document.body.append(s); setTimeout(() => s.remove(), 1200);
    });
  }
  // 0 = domingo. Semana 12h–18h; sábado e domingo 10h–20h (bio do @point.anjos)
  function status() {
    const p = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
    const fds = p.getDay() === 0 || p.getDay() === 6, h = p.getHours() + p.getMinutes() / 60;
    const ini = fds ? 10 : 12, fim = fds ? 20 : 18, aberto = h >= ini && h < fim;
    const el = document.getElementById("pointStatus");
    el.classList.toggle("fech", !aberto);
    el.querySelector("span").textContent = aberto ? `Point aberto agora, até ${fim}h`
      : h < ini ? `Point abre hoje às ${ini}h` : `Point abre amanhã às ${p.getDay() === 5 || p.getDay() === 6 ? 10 : 12}h`;
  }
  status(); setInterval(status, 60000);

  // monte seu cascão
  const todos = [...new Set(ITENS.filter(i => i.cat.id !== "copinho" && i.cat.id !== "zero").map(i => i.sabor))];
  const chips = document.getElementById("chips"), bolas = document.getElementById("bolas"),
    frase = document.getElementById("cascaoFrase"), limpar = document.getElementById("cascaoLimpar");
  let escolhidos = [];
  function desenhar() {
    bolas.innerHTML = "";
    escolhidos.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bola"; b.style.background = corDe(s);
      b.style.bottom = 112 + i * 56 + "px"; b.style.zIndex = i + 1;
      b.title = "Tirar " + s; b.setAttribute("aria-label", "Tirar a bola de " + s);
      b.onclick = () => { escolhidos.splice(i, 1); desenhar(); };
      bolas.append(b);
    });
    frase.textContent = !escolhidos.length ? "Escolha até 3 bolas"
      : escolhidos.join(" + ") + (escolhidos.length === 3 ? " — ficou lindo! 😍" : "");
    limpar.hidden = !escolhidos.length;
    chips.querySelectorAll("button").forEach(c => c.classList.toggle("on", escolhidos.includes(c.textContent)));
  }
  function mostrarChips() {
    chips.innerHTML = "";
    [...todos].sort(() => Math.random() - .5).slice(0, 10).forEach(s => {
      const c = document.createElement("button");
      c.type = "button"; c.textContent = s; c.style.setProperty("--cor", corDe(s));
      c.onclick = () => {
        if (escolhidos.length === 3) { frase.textContent = "Cascão cheio! Toque numa bola para trocar."; return; }
        escolhidos.push(s); desenhar();
        if (escolhidos.length === 3) { const r = bolas.parentElement.getBoundingClientRect(); confete(r.left + r.width / 2, r.top + 60); }
      };
      chips.append(c);
    });
    desenhar();
  }
  document.getElementById("cascaoOutros").onclick = mostrarChips;
  limpar.onclick = () => { escolhidos = []; desenhar(); };
  mostrarChips();

  // galeria em tela cheia
  const fotos = [...document.querySelectorAll("#galeria button")], visor = document.getElementById("visor");
  let atual = 0;
  function ver(i) {
    atual = (i + fotos.length) % fotos.length;
    const img = fotos[atual].querySelector("img");
    visor.querySelector("img").src = img.src; visor.querySelector("img").alt = img.alt;
    visor.querySelector("p").textContent = fotos[atual].dataset.legenda;
    if (!visor.open) visor.showModal();
  }
  fotos.forEach((f, i) => f.onclick = () => ver(i));
  visor.querySelector(".ant").onclick = () => ver(atual - 1);
  visor.querySelector(".prox").onclick = () => ver(atual + 1);
  visor.querySelector(".x").onclick = () => visor.close();
  visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });
  visor.addEventListener("keydown", e => { if (e.key === "ArrowLeft") ver(atual - 1); if (e.key === "ArrowRight") ver(atual + 1); });
})();
