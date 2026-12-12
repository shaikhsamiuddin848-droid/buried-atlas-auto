/* Buried Atlas kit: museum-catalogue / dig-site overlays for archaeology-discovery documentaries.
   Used ONLY by the Buried Atlas channel. Sits on top of the shot engine in ../explainer/kit.js (KIT.scene).
   Every function returns an HTML string for a KIT.scene item ({ html, x, y, w, at, anim, ... }) or a shot `over`.
   Fonts (load in the scene <head>): DM Serif Display (titles), Source Sans 3 (text), Red Hat Mono (dates, numbers, catalogue data).
   Look: umber, trench brown, papyrus white, dust; lapis-blue accent; terracotta for destruction only.
   Never Deep Time era strips / LAYER cards / Cinzel, DOC cards, Strange Earth pin tags, Last Light CHAPTER cards.

   BA.trench(n, title)          chapter card: "TRENCH IV" (mono) + DM Serif Display title between thin double rules (item, 1920 wide)
   BA.page(o)                  umber page with a faint excavation grid (shot.over) for numbers / diagrams
   BA.num(big, unit, o)        big Red Hat Mono count-up in lapis (wrap digits in <span class="num">), papyrus unit
   BA.note(text, o)            caption, lower-left, lapis rule
   BA.dateline(label, pos, o)  BCE | CE ruler along the bottom, lapis diamond at pos (0..1) → item at x 0, y 860
   BA.find(o)                  museum find card: {no, name, date, place, found} (item ~620 wide)
   BA.grid(o)                  dig grid over a photo (shot.over or item 1920): o.cols, o.rows, o.hi = "C3", o.label
   BA.scan(img, o)             LiDAR scan reveal of the same picture: lapis point-cloud copy (item 1920, anim "wipe" dur 2.4)
   BA.scanLine()               bright vertical scan line (item, move x 0 → 1920 with the wipe)
   BA.credit(text)             small photo credit (top-right)
   BA.recon(text)              "AI RECONSTRUCTION" tag
   BA.title(text, sub)         big DM Serif Display title, centred (title / end cards)
   BA.timeline(items, o)       horizontal timeline on umber: [[year, text], ...], o.hi (item, 1500 wide)
   BA.frame(img, cap, o)       framed print on a papyrus mount for small / old images
   BA.quote(text, by)          quotation from a report / letter / inscription (item 1500 wide)
   BA.mark(o)                  channel mark: half-buried atlas globe + BURIED ATLAS wordmark ({size, text:false, fill})
   BA.gradeCSS(id)             CSS for the scene root: warm umber shadows + soft vignette
*/
(function () {
  const C = { umb: "#14100c", tr: "#2b231b", tr2: "#3a3026", pap: "#ecdfc4", dust: "#b9a98a", lap: "#4f7fdc", lap2: "#8fb0f0", terra: "#c0663e" };
  const FR = "font-family:'DM Serif Display',Georgia,serif;", SS = "font-family:'Source Sans 3','Source Sans Pro',Arial,sans-serif;", JM = "font-family:'Red Hat Mono',monospace;";
  const BA = { C };
  let uidN = 0; const uid = (p) => p + "_" + (++uidN);
  const full = (svg) => `<svg style="position:absolute;inset:0" width="1920" height="1080" viewBox="0 0 1920 1080">${svg}</svg>`;
  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const LETTERS = "ABCDEFGHIJKL";
  const assetBase = () => { const r = document.querySelector("[data-video]"); return r ? `/assets/${r.dataset.video}/` : "/assets/"; };
  const rules = (w) => `<div style="width:${w}px;margin:0 auto;border-top:2px solid ${C.dust};border-bottom:1px solid ${C.dust};height:6px;opacity:.8"></div>`;

  BA.trench = (n, title, o = {}) => `<div style="width:1920px;text-align:center">
      <div style="${JM}font-size:28px;letter-spacing:.55em;padding-left:.55em;color:${C.lap2}">TRENCH ${ROMAN[n] || n}</div>
      <div style="margin-top:26px">${rules(o.rule || 900)}</div>
      <div style="${FR}font-weight:400;font-size:${o.size || 100}px;letter-spacing:.01em;color:${C.pap};margin:22px 0 26px;line-height:1.05;text-shadow:0 4px 30px rgba(0,0,0,.8)">${title}</div>
      ${rules(o.rule || 900)}
      <div style="margin:22px auto 0;width:14px;height:14px;transform:rotate(45deg);background:${C.lap}"></div></div>`;

  BA.page = (o = {}) => { const g = uid("pg"), cell = o.cell || 120;
    let grid = ""; for (let x = 0; x <= 1920; x += cell) grid += `<path d="M${x} 0V1080" stroke="${C.dust}" stroke-opacity=".06" stroke-width="1.5"/>`;
    for (let y = 0; y <= 1080; y += cell) grid += `<path d="M0 ${y}H1920" stroke="${C.dust}" stroke-opacity=".06" stroke-width="1.5"/>`;
    return full(`<defs><radialGradient id="${g}" cx="50%" cy="42%" r="78%"><stop offset="0%" stop-color="${C.tr}"/><stop offset="100%" stop-color="${C.umb}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#${g})"/>${grid}`);
  };

  BA.num = (big, unit, o = {}) => `<div style="text-align:${o.align || "center"}">
      <div style="${JM}font-weight:500;font-size:${o.size || 220}px;line-height:.95;color:${o.color || C.lap2};letter-spacing:-.03em;text-shadow:0 0 60px rgba(79,127,220,.25);white-space:nowrap">${big}</div>
      ${unit ? `<div style="${FR}font-weight:400;font-size:${o.unit || 50}px;color:${C.pap};margin-top:18px;white-space:nowrap">${unit}</div>` : ""}
      ${o.note ? `<div style="${SS}font-size:30px;color:${C.dust};margin-top:14px">${o.note}</div>` : ""}</div>`;

  BA.note = (text, o = {}) => `<div style="display:inline-block;${o.w ? `width:${o.w}px;` : "white-space:nowrap;"}border-left:4px solid ${o.color || C.lap};padding:6px 0 8px 22px;background:linear-gradient(90deg,rgba(20,16,12,.8),rgba(20,16,12,0))">
      <div style="${SS}font-weight:600;font-size:${o.size || 38}px;line-height:1.25;color:${C.pap};letter-spacing:.02em;text-shadow:0 2px 10px rgba(0,0,0,.8)">${text}</div></div>`;

  BA.dateline = (label, pos = 0.5, o = {}) => {
    const w = 1600, x0 = 160, mx = x0 + pos * w, zero = x0 + (o.zero ?? 0.75) * w;
    let ticks = ""; for (let i = 0; i <= 40; i++) { const x = x0 + (i / 40) * w; ticks += `<div style="position:absolute;left:${x}px;top:${i % 5 ? 70 : 62}px;width:2px;height:${i % 5 ? 10 : 18}px;background:${C.dust};opacity:.7"></div>`; }
    return `<div style="position:relative;width:1920px;height:130px">
      <div style="position:absolute;left:${x0}px;top:79px;width:${w}px;height:2px;background:${C.dust};opacity:.8"></div>${ticks}
      <div style="position:absolute;left:${zero - 1}px;top:52px;width:3px;height:38px;background:${C.pap}"></div>
      <div style="position:absolute;left:${zero - 120}px;width:110px;top:98px;text-align:right;${JM}font-size:20px;letter-spacing:.2em;color:${C.dust}">${o.left || "BCE"}</div>
      <div style="position:absolute;left:${zero + 12}px;top:98px;${JM}font-size:20px;letter-spacing:.2em;color:${C.dust}">${o.right || "CE"}</div>
      <div style="position:absolute;left:${mx - 13}px;top:66px;width:26px;height:26px;transform:rotate(45deg);background:${C.lap};box-shadow:0 0 22px ${C.lap}"></div>
      <div style="position:absolute;left:${Math.min(Math.max(mx - 400, 40), 1080)}px;width:800px;top:0;text-align:center;${JM}font-weight:500;font-size:32px;letter-spacing:.2em;color:${C.pap};text-shadow:0 2px 10px #000">${label}</div></div>`;
  };

  BA.find = (o = {}) => `<div style="width:${o.w || 620}px;background:rgba(236,223,196,.94);border-left:8px solid ${C.lap};padding:20px 28px 22px;box-shadow:0 18px 50px rgba(0,0,0,.6)">
      <div style="${JM}font-size:20px;letter-spacing:.3em;color:#5a4d3c">FIND ${String(o.no ?? 1).padStart(2, "0")}${o.cat ? ` · ${o.cat}` : ""}</div>
      <div style="${FR}font-weight:400;font-size:${o.size || 44}px;line-height:1.1;color:${C.umb};margin-top:10px">${o.name || ""}</div>
      <div style="height:1px;background:#8a7a60;margin:14px 0 12px"></div>
      ${[["DATE", o.date], ["PLACE", o.place], ["FOUND", o.found]].filter(([, v]) => v).map(([k, v]) => `<div style="display:flex;gap:18px;${SS}font-size:26px;line-height:1.35;color:#2b231b"><span style="${JM}font-size:18px;letter-spacing:.2em;color:#7a6a52;width:90px;padding-top:5px">${k}</span><span>${v}</span></div>`).join("")}</div>`;

  BA.grid = (o = {}) => {
    const cols = o.cols || 8, rows = o.rows || 4, x0 = o.x0 ?? 160, y0 = o.y0 ?? 160, w = o.w || 1600, h = o.h || 760, cw = w / cols, rh = h / rows;
    let g = "";
    for (let c = 0; c <= cols; c++) g += `<path d="M${x0 + c * cw} ${y0}V${y0 + h}" stroke="${C.pap}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="10 8"/>`;
    for (let r = 0; r <= rows; r++) g += `<path d="M${x0} ${y0 + r * rh}H${x0 + w}" stroke="${C.pap}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="10 8"/>`;
    for (let c = 0; c < cols; c++) g += `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 16}" font-family="Red Hat Mono" font-size="22" fill="${C.pap}" fill-opacity=".8" text-anchor="middle">${LETTERS[c]}</text>`;
    for (let r = 0; r < rows; r++) g += `<text x="${x0 - 18}" y="${y0 + r * rh + rh / 2 + 8}" font-family="Red Hat Mono" font-size="22" fill="${C.pap}" fill-opacity=".8" text-anchor="end">${r + 1}</text>`;
    if (o.hi) { const c = LETTERS.indexOf(o.hi[0].toUpperCase()), r = +o.hi.slice(1) - 1;
      g += `<rect x="${x0 + c * cw}" y="${y0 + r * rh}" width="${cw}" height="${rh}" fill="${C.lap}" fill-opacity=".18" stroke="${C.lap2}" stroke-width="5"/>`;
      if (o.label) g += `<text x="${x0 + c * cw + 12}" y="${y0 + r * rh + rh + 34}" font-family="Red Hat Mono" font-size="24" letter-spacing="4" fill="${C.lap2}">${o.label}</text>`; }
    return full(g);
  };

  BA.scan = (img, o = {}) => {
    return `<div style="position:relative;width:1920px;height:1080px">
      <div style="position:absolute;inset:0;background:url(${assetBase()}${img}) ${o.pos || "center"}/cover;filter:grayscale(1) contrast(1.5) brightness(.75)"></div>
      <div style="position:absolute;inset:0;background:${C.lap};mix-blend-mode:color"></div>
      <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(143,176,240,.55) 1.6px,transparent 1.9px);background-size:8px 8px"></div>
      <div style="position:absolute;left:60px;bottom:60px;${JM}font-size:22px;letter-spacing:.3em;color:${C.lap2}">${o.label || "LIDAR SCAN"}</div></div>`;
  };
  BA.scanLine = () => `<div style="width:6px;height:1080px;background:${C.lap2};box-shadow:0 0 30px 10px rgba(79,127,220,.7)"></div>`;

  BA.credit = (text) => `<div style="${JM}font-size:19px;color:${C.pap};opacity:.72;text-shadow:0 1px 4px #000;white-space:nowrap;letter-spacing:.04em">${text}</div>`;
  BA.recon = (text) => `<div style="${JM}font-size:19px;letter-spacing:.2em;color:${C.pap};opacity:.85;border:1px solid rgba(143,176,240,.7);padding:4px 12px;white-space:nowrap;background:rgba(20,16,12,.4)">${text || "AI RECONSTRUCTION"}</div>`;

  BA.title = (text, sub, o = {}) => `<div style="width:1920px;text-align:center">
      <div style="${FR}font-weight:400;font-size:${o.size || 124}px;color:${C.pap};line-height:1.05;text-shadow:0 6px 40px rgba(0,0,0,.9)">${text}</div>
      ${sub ? `<div style="${FR}font-weight:400;font-style:italic;font-size:${Math.round((o.size || 124) * .62)}px;color:${C.lap2};margin-top:14px;text-shadow:0 4px 30px rgba(0,0,0,.9)">${sub}</div>` : ""}</div>`;

  BA.timeline = (items, o = {}) => {
    const w = o.w || 1500, n = items.length, step = w / (n - 1 || 1);
    return `<div style="position:relative;width:${w}px;height:290px">
      <div style="position:absolute;left:0;right:0;top:110px;height:2px;background:${C.dust}"></div>
      ${items.map(([l, txt], i) => `<div style="position:absolute;left:${i * step - 150}px;top:0;width:300px;text-align:center">
        <div style="${JM}font-weight:500;font-size:46px;line-height:1;color:${i === o.hi ? C.lap2 : C.pap}">${l}</div>
        <div style="margin:${i === o.hi ? 30 : 34}px auto 0;width:${i === o.hi ? 26 : 16}px;height:${i === o.hi ? 26 : 16}px;transform:rotate(45deg);background:${i === o.hi ? C.lap : C.dust}"></div>
        <div style="${SS}font-size:28px;line-height:1.25;color:${C.dust};margin-top:22px">${txt}</div></div>`).join("")}</div>`;
  };

  BA.frame = (img, cap, o = {}) => `<div style="display:inline-block;background:${C.pap};padding:16px 16px ${cap ? 10 : 16}px;box-shadow:0 20px 50px rgba(0,0,0,.75)">
      <img src="${assetBase()}${img}" style="display:block;width:${o.w || 560}px;${o.h ? `height:${o.h}px;object-fit:${o.fit || "cover"};` : ""}"/>
      ${cap ? `<div style="${JM}font-size:19px;color:${C.umb};margin-top:8px;text-align:center;letter-spacing:.06em">${cap}</div>` : ""}</div>`;

  BA.quote = (text, by) => `<div style="width:1500px;text-align:center">
      <div style="${FR}font-size:120px;line-height:.55;color:${C.lap2}">“</div>
      <div style="${FR}font-style:italic;font-weight:400;font-size:58px;line-height:1.28;color:${C.pap}">${text}</div>
      ${by ? `<div style="${JM}font-size:24px;letter-spacing:.24em;color:${C.dust};margin-top:34px">${by}</div>` : ""}</div>`;

  BA.mark = (o = {}) => { const s = o.size || 1, gl = o.ground ?? 46; // half-buried atlas globe (logo)
    const R = 118, g = uid("clip");
    let grid = ""; for (let x = -150; x <= 150; x += 30) grid += `<path d="M${x} ${gl + 12}V150" stroke="${C.dust}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 6"/>`;
    for (let y = gl + 40; y <= 150; y += 34) grid += `<path d="M-150 ${y}H150" stroke="${C.dust}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 6"/>`;
    const globe = `<circle r="${R}" fill="${o.fill || "none"}" stroke="${C.pap}" stroke-width="7"/>
      <ellipse rx="${R * .45}" ry="${R}" fill="none" stroke="${C.pap}" stroke-width="4"/><ellipse rx="${R * .82}" ry="${R}" fill="none" stroke="${C.pap}" stroke-width="3" opacity=".7"/>
      <path d="M0 ${-R}V${R}" stroke="${C.pap}" stroke-width="4"/><path d="M${-R} 0H${R}" stroke="${C.pap}" stroke-width="4"/>
      <ellipse cy="${-R * .5}" rx="${R * .866}" ry="${R * .12}" fill="none" stroke="${C.pap}" stroke-width="3" opacity=".7"/>`;
    return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:${24 * s}px">
      <svg width="${300 * s}" height="${300 * s}" viewBox="-150 -150 300 300"><defs><clipPath id="${g}"><rect x="-150" y="-150" width="300" height="${150 + gl}"/></clipPath></defs>
        <g clip-path="url(#${g})">${globe}</g>
        <path d="M-150 ${gl}H150" stroke="${C.pap}" stroke-width="6"/>${grid}
        <rect x="-11" y="${-R - 34}" width="22" height="22" transform="rotate(45 0 ${-R - 23})" fill="${C.lap}"/></svg>
      ${o.text === false ? "" : `<div style="${FR}font-weight:400;font-size:${74 * s}px;letter-spacing:.06em;color:${C.pap};white-space:nowrap">BURIED ATLAS</div>`}</div>`;
  };

  BA.gradeCSS = (id) => `#${id} .photo{filter:sepia(.12) saturate(1.02) contrast(1.06) brightness(.95)}
    #${id} .vig{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 58%,rgba(20,16,12,.5) 100%)}`;

  window.BA = BA;
})();
