// Shows the .md pages (content.js, made by build.py): a small Markdown reader, menu, search, languages.
(function () {
  "use strict";
  const W = window.WIKI;
  const SAY = {
    en: { search: "Search the wiki", none: "Nothing found for", found: "Results for", shot: "Screenshot to come", missing: "This page is not written yet." },
    pt: { search: "Buscar na wiki", none: "Nada encontrado para", found: "Resultados para", shot: "Print a ser colocado", missing: "Esta página ainda não foi escrita." },
    zh: { search: "搜索 wiki", none: "未找到", found: "搜索结果：", shot: "截图待补", missing: "此页面尚未写好。" },
  };
  const order = W.nav.flatMap((g) => g.pages);
  const $ = (id) => document.getElementById(id);
  let lang = "en", page = "home";

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u3400-\u9fff]+/g, "-").replace(/^-|-$/g, "");
  const plain = (s) => s.replace(/<!--[\s\S]*?-->/g, "").replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<\/?kbd>/g, "").replace(/[*`#>|]/g, " ").replace(/:?-{3,}:?/g, " ").replace(/\s+/g, " ");
  const titleOf = (l, p) => { const m = /^# (.+)$/m.exec((W.pages[l] || {})[p] || ""); return m ? m[1] : p; };

  // ---- Markdown: what the pages use - headings, lists, tables, quotes, code, images, links ----
  function inline(text) {
    const kept = [];
    const keep = (html) => "\u0000" + (kept.push(html) - 1) + "\u0000";
    let s = text.replace(/`([^`]+)`/g, (_, c) => keep("<code>" + esc(c) + "</code>"));
    s = s.replace(/<kbd>(.*?)<\/kbd>/g, (_, k) => keep("<kbd>" + esc(k) + "</kbd>"));
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, to) => {
      const own = /^([\w-]+)\.md(?:#(.+))?$/.exec(to);
      const href = own ? "#" + lang + "/" + own[1] + (own[2] ? "/" + own[2] : "") : to;
      return '<a href="' + href + '"' + (own || to[0] === "#" ? "" : ' rel="noopener"') + ">" + label + "</a>";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    return s.replace(/\u0000(\d+)\u0000/g, (_, n) => kept[n]);
  }

  function figure(alt, src) {
    const file = src.replace(/^\.\.\//, "");
    return '<figure><img src="' + esc(file) + '" alt="' + esc(alt) + '" data-file="' + esc(file) + '"><figcaption>' + inline(alt) + "</figcaption></figure>";
  }

  function list(lines) {
    const base = /^ */.exec(lines[0])[0].length;
    const tag = /^\s*\d+\./.test(lines[0]) ? "ol" : "ul";
    const items = [];
    for (const l of lines) {
      const m = /^( *)(?:[-*]|\d+\.) +(.*)$/.exec(l);
      if (m && m[1].length === base) items.push([m[2]]);
      else items[items.length - 1].push(l);
    }
    const first = tag === "ol" ? parseInt(lines[0], 10) : 1;      // a list may go on after a table
    return "<" + tag + (first > 1 ? ' start="' + first + '"' : "") + ">" + items.map((it) => {
      const at = it.findIndex((l, i) => i > 0 && /^ *(?:[-*]|\d+\.) /.test(l));
      const text = (at < 0 ? it : it.slice(0, at)).map((l) => l.trim()).join(" ");
      return "<li>" + inline(text) + (at < 0 ? "" : list(it.slice(at))) + "</li>";
    }).join("") + "</" + tag + ">";
  }

  function markdown(src) {
    const L = src.replace(/<!--[\s\S]*?-->\n?/g, "").split("\n");
    const out = [];
    const isList = (l) => /^ *(?:[-*]|\d+\.) /.test(l);
    const starts = (l) => /^(#{1,4} |```|> ?|\||!\[)/.test(l) || isList(l);
    for (let i = 0; i < L.length;) {
      const l = L[i];
      let m;
      if (!l.trim()) { i++; continue; }
      if ((m = /^(#{1,4}) (.+)$/.exec(l))) {
        const n = m[1].length, id = slug(m[2]);
        out.push(n === 1 ? "<h1>" + inline(m[2]) + "</h1>" : `<h${n} id="${id}"><a href="#${lang}/${page}/${id}">${inline(m[2])}</a></h${n}>`);
        i++;
      } else if (/^```/.test(l)) {
        const code = [];
        for (i++; i < L.length && !/^```/.test(L[i]); i++) code.push(L[i]);
        i++;
        out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>");
      } else if (/^>/.test(l)) {
        const q = [];
        for (; i < L.length && /^>/.test(L[i]); i++) q.push(L[i].replace(/^> ?/, ""));
        out.push("<blockquote>" + markdown(q.join("\n")) + "</blockquote>");
      } else if (/^\|/.test(l)) {
        const rows = [];
        for (; i < L.length && /^\|/.test(L[i]); i++) rows.push(L[i].replace(/^\||\|\s*$/g, "").split("|").map((c) => inline(c.trim())));
        out.push('<div class="wide"><table><thead><tr>' + rows[0].map((c) => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>" +
          rows.slice(2).map((r) => r.slice(1).every((c) => !c.trim())       // a row with nothing but its first cell heads a group
            ? '<tr class="group"><td colspan="' + r.length + '">' + r[0] + "</td></tr>"
            : "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>");
      } else if ((m = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(l))) {
        out.push(figure(m[1], m[2]));
        i++;
      } else if (isList(l)) {
        const items = [];
        for (; i < L.length && L[i].trim() && (isList(L[i]) || /^ +\S/.test(L[i])); i++) items.push(L[i]);
        out.push(list(items));
      } else {
        const p = [];
        for (; i < L.length && L[i].trim() && !(p.length && starts(L[i])); i++) p.push(L[i].trim());
        out.push("<p>" + inline(p.join(" ")) + "</p>");
      }
    }
    return out.join("\n");
  }

  // ---- the page, the menu, the search ----
  function frame() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang === "zh" ? "zh-CN" : "en";
    $("version").textContent = W.version;
    $("search").placeholder = SAY[lang].search;
    $("search-label").textContent = SAY[lang].search;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelector(".brand").href = "#" + lang + "/home";
    $("side").innerHTML = W.nav.map((g) => "<h2>" + esc(g.group[lang]) + "</h2>" + g.pages.map((p) =>
      `<a href="#${lang}/${p}"${p === page ? ' aria-current="page"' : ""}>${esc(titleOf(lang, p))}</a>`).join("")).join("");
  }

  function show(anchor) {
    frame();
    const text = (W.pages[lang] || {})[page];
    document.title = titleOf(lang, page) + " - Quartermaster";
    const at = order.indexOf(page);
    const link = (p, before) => p ? `<a href="#${lang}/${p}">${before ? "← " : ""}${esc(titleOf(lang, p))}${before ? "" : " →"}</a>` : "<span></span>";
    $("page").innerHTML = (text ? markdown(text) : "<p>" + SAY[lang].missing + "</p>") +
      `<div class="next">${link(order[at - 1], true)}${link(order[at + 1], false)}</div>`;
    $("page").querySelectorAll("img").forEach((img) => img.addEventListener("error", () => {
      const box = document.createElement("div");
      box.className = "shot";
      box.textContent = SAY[lang].shot + ": " + img.dataset.file;
      img.replaceWith(box);
    }));
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  function search(words) {
    const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const want = fold(words).split(/\s+/).filter(Boolean);
    const hits = order.map((p) => {
      const title = titleOf(lang, p), text = plain((W.pages[lang] || {})[p] || ""), flat = fold(text);
      if (!want.every((w) => flat.includes(w))) return null;
      const at = flat.indexOf(want[0]);
      const cut = esc((at > 70 ? "…" : "") + text.slice(Math.max(0, at - 70), at + 130) + "…");
      const score = want.reduce((n, w) => n + flat.split(w).length - 1 + (fold(title).includes(w) ? 50 : 0), 0);
      const safe = want.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
      return { p, title, cut: cut.replace(new RegExp("(" + safe + ")", "gi"), "<mark>$1</mark>"), score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    $("page").innerHTML = "<h1>" + (hits.length ? SAY[lang].found : SAY[lang].none) + " “" + esc(words) + "”</h1>" +
      '<ul class="hits">' + hits.map((h) => `<li><a href="#${lang}/${h.p}">${esc(h.title)}</a><p>${h.cut}</p></li>`).join("") + "</ul>";
    window.scrollTo(0, 0);
  }

  function route() {
    const parts = decodeURIComponent(location.hash.slice(1)).split("/");
    let saved = null;
    try { saved = localStorage.getItem("qm-lang"); } catch (e) { /* storage may be blocked */ }
    lang = W.pages[parts[0]] ? parts[0] : W.pages[saved] ? saved : /^pt/i.test(navigator.language || "") ? "pt" : "en";
    page = order.includes(parts[1]) ? parts[1] : "home";
    $("search").value = "";
    $("side").classList.remove("open");
    $("menu").setAttribute("aria-expanded", "false");
    show(parts[2]);
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    try { localStorage.setItem("qm-lang", b.dataset.lang); } catch (e) { /* not kept */ }
    location.hash = b.dataset.lang + "/" + page;
  }));
  $("menu").addEventListener("click", () => $("menu").setAttribute("aria-expanded", String($("side").classList.toggle("open"))));
  $("side").addEventListener("click", (e) => { if (e.target.closest("[aria-current]")) $("side").classList.remove("open"); });
  $("search").addEventListener("input", (e) => { const q = e.target.value.trim(); if (q.length > 1) search(q); else show(); });
  window.addEventListener("hashchange", route);
  route();
})();
