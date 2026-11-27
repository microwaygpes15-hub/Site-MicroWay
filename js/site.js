"use strict";
/* Recursos extras do site: notícias, chamada do campeonato e estatísticas ANÔNIMAS de visita */
(() => {
  const $ = id => document.getElementById(id);
  const el = (t, txt, c) => { const e = document.createElement(t); if (txt != null) e.textContent = txt; if (c) e.className = c; return e; };

  /* ── visitante anônimo (código aleatório, sem nome, sem IP) ── */
  let vid = "anonimo00000";
  try { vid = localStorage.getItem("mw_vid") || ""; if (!vid) { vid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/[^A-Za-z0-9]/g, "").slice(0, 24); localStorage.setItem("mw_vid", vid); } } catch {}
  const enviar = (t, a) => { try { const corpo = JSON.stringify({ t, a, v: vid }); if (!navigator.sendBeacon || !navigator.sendBeacon("/api/evento", new Blob([corpo], { type: "text/plain" }))) fetch("/api/evento", { method: "POST", body: corpo, keepalive: true }).catch(() => {}); } catch {} };
  enviar("visita", "inicio");

  // seções vistas (conta uma vez por visita)
  const vistas = new Set();
  if ("IntersectionObserver" in window) {
    const ob = new IntersectionObserver(es => es.forEach(e => { const id = e.target.id; if (e.isIntersecting && !vistas.has(id)) { vistas.add(id); enviar("secao", id); ob.unobserve(e.target); } }), { threshold: 0.35 });
    ["cursos", "barbeiro", "historia", "avaliacoes", "ciee", "projetos", "banco-ideias", "ideia", "feedback", "indique", "noticias", "contato", "campeonato-site"].forEach(id => { const s = $(id); if (s) ob.observe(s); });
  }
  // cliques importantes
  document.addEventListener("click", e => {
    const a = e.target.closest("a,button"); if (!a) return;
    const href = a.getAttribute("href") || "", txt = (a.dataset.wa || "") + a.textContent;
    let alvo = null;
    if (a.matches(".gp-play")) alvo = "jogo-play";
    else if (a.matches(".yt-facade,.video-btn")) alvo = "video-play";
    else if (a.closest("#projFiltros")) alvo = "projeto-filtro";
    else if (a.matches(".banco-btn")) alvo = "banco-abrir";
    else if (a.id === "bmPdf") alvo = "banco-pdf";
    else if (/jogarProjeto|Jogar/.test(a.textContent + (a.getAttribute("aria-label") || "")) && a.closest(".proj-card")) alvo = /Caçador/.test(a.closest(".proj-card").textContent) ? "jogo-cacador" : "jogo-futebol";
    else if (a.matches(".cv-choice-btn.hl")) alvo = "curriculo-inicio";
    else if (/Baixar meu currículo/.test(a.textContent)) alvo = "curriculo-pdf";
    else if (a.closest("#fbForm") && (a.type === "submit" || a.matches(".cv-link"))) alvo = "feedback-envio";
    else if (a.closest(".ind-form") && (a.type === "submit" || a.matches(".cv-link"))) alvo = "indicacao-envio";
    else if (a.closest(".depo-card")) alvo = "depoimento";
    else if (a.matches(".form-submit") && a.closest(".contact-form")) alvo = "contato-envio";
    else if (a.matches(".tec-item")) alvo = "noticia";
    else if (/campeonato/.test(href)) alvo = "campeonato-abrir";
    else if (/ciee\.app/.test(href)) alvo = "ciee-cadastro";
    else if (/wa\.me/.test(href) && /barbeiro/i.test(txt)) alvo = "curso-barbeiro";
    else if (/wa\.me/.test(href)) alvo = "whatsapp";
    else if (/instagram\.com|ig\.me/.test(href)) alvo = "instagram";
    else if (/facebook\.com/.test(href)) alvo = "facebook";
    if (alvo) enviar("clique", alvo);
  }, { capture: true, passive: true });

  /* ── chamada do campeonato ── */
  fetch("/api/status", { credentials: "same-origin" }).then(r => r.ok ? r.json() : Promise.reject()).then(st => {
    const tag = $("campTag"), desc = $("campDesc"), cd = $("campCd");
    if (st.estado === "aberto") {
      tag.textContent = "🟢 Aberto agora"; tag.classList.add("aberto");
      desc.textContent = st.cadastroAberto ? "O campeonato começou! Crie sua conta com e-mail, nome de usuário e senha e dispute o Top 10." : "O campeonato está rolando! Entre com seu e-mail e senha e tente bater seu recorde.";
      $("campBtn").textContent = "⌨️ Entrar no campeonato →";
    } else if (st.estado === "encerrado") {
      tag.textContent = "🏁 Encerrado"; desc.textContent = "O campeonato terminou. Veja quem ficou no Top 10!"; $("campBtn").textContent = "🏆 Ver ranking final →";
    } else {
      const ini = Date.parse(st.inicio || "");
      if (isFinite(ini) && ini > st.agora) {
        const base = Date.now(), dif = ini - st.agora; cd.hidden = false;
        const tick = () => { let s = Math.max(0, Math.floor((dif - (Date.now() - base)) / 1000)); const d = Math.floor(s / 86400); s %= 86400; cd.textContent = "⏰ Começa em " + (d ? d + "d " : "") + Math.floor(s / 3600) + "h " + Math.floor(s % 3600 / 60) + "min " + (s % 60) + "s"; };
        tick(); setInterval(tick, 1000);
      }
    }
  }).catch(() => {   // site sem servidor (hospedagem só de arquivos): campeonato aparece como "em breve"
    const b = $("campBtn"); if (b) { b.removeAttribute("href"); b.textContent = "🔒 Em breve"; b.style.opacity = ".7"; b.style.cursor = "default"; }
  });

  /* ── notícias de tecnologia ── */
  fetch("/api/noticias").then(r => r.ok ? r.json() : Promise.reject()).then(lista => {
    if (!Array.isArray(lista) || !lista.length) return;
    const box = $("tecNews"), grid = $("tecGrid"), filtros = $("tecFiltros");
    box.hidden = false;
    const cats = [...new Map(lista.map(n => [n.categoria, n.categoriaNome])).entries()];
    const desenhar = cat => {
      grid.replaceChildren();
      lista.filter(n => !cat || n.categoria === cat).forEach((n, i) => {
        if (!/^https:\/\//.test(n.link)) return;
        const a = el("a", null, "tec-item" + (i === 0 && !cat ? " destaque" : ""));
        a.href = n.link; a.target = "_blank"; a.rel = "noopener noreferrer";
        const quando = Math.max(1, Math.round((Date.now() - n.publicada) / 3.6e6));
        a.append(el("span", n.categoriaNome, "tec-cat"), el("span", n.titulo, "tec-tit"));
        const meta = el("span", null, "tec-meta"); meta.append(el("span", n.fonte), el("span", quando < 24 ? "há " + quando + "h" : "há " + Math.round(quando / 24) + " dia(s)"));
        a.append(meta); grid.append(a);
      });
    };
    const bTodos = el("button", "🔥 Todas", "ativo"); filtros.append(bTodos);
    const botoes = [bTodos];
    bTodos.addEventListener("click", () => { botoes.forEach(b => b.classList.toggle("ativo", b === bTodos)); desenhar(null); });
    cats.forEach(([id, nome]) => { const b = el("button", nome); botoes.push(b); b.addEventListener("click", () => { botoes.forEach(x => x.classList.toggle("ativo", x === b)); desenhar(id); }); filtros.append(b); });
    desenhar(null);
  }).catch(() => {});
})();
