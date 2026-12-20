/* Génère l'annuaire café (fr/en/ar) : une page d'accueil + une page par catégorie, à partir de _tools/annuaire-data.js.
   Met aussi à jour sitemap.xml (entrées de l'annuaire).  À relancer après modification :  node _tools/build-annuaire.js */
const fs = require("fs"), path = require("path");
const { GOV, TAGS, CATS } = require("./annuaire-data.js");
const ROOT = path.resolve(__dirname, ".."), SITE = "https://formosaespresso.com";
const LANGS = ["fr", "en", "ar"], LI = { fr: 0, en: 1, ar: 2 };
const TODAY = new Date().toISOString().slice(0, 10);
const HUB = { fr: "annuaire/index.html", en: "en/directory/index.html", ar: "ar/directory/index.html" };
const HUBURL = { fr: "annuaire/", en: "en/directory/", ar: "ar/directory/" };
const WA = "https://wa.me/886973872881", MAIL = "contact@formosaespresso.com";
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://gc.zgo.at; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https://amineformosa.goatcounter.com; connect-src https://amineformosa.goatcounter.com; base-uri 'self'; object-src 'none'; upgrade-insecure-requests";

const UI = {
  fr: { home: "Accueil", dir: "Annuaire café", hubTitle: "Annuaire café en Tunisie", hubLead: "Trouvez rapidement un vendeur d’équipement, un torréfacteur ou un technicien pour votre café, partout en Tunisie.",
        search: "Rechercher un nom, une ville, une marque…", region: "Région", allRegions: "Toutes les régions", allTypes: "Tout", count: n => `${n} adresse${n > 1 ? "s" : ""}`, none: "Aucun résultat. Essayez un autre mot ou une autre région.",
        call: "Appeler", site: "Site web", fb: "Facebook", ig: "Instagram", mail: "E-mail", entries: "adresses", see: "Voir la liste",
        note: "Annuaire indépendant, établi à partir d’informations publiées par les entreprises elles-mêmes (page professionnelle, site, téléphone de la boutique). Figurer ici ne signifie pas un partenariat avec Formosa Espresso. Vérifiez les coordonnées avant de vous déplacer.",
        addH: "Votre entreprise manque ou une information est fausse ?", addP: "Écrivez-nous pour ajouter, corriger ou retirer une fiche. C’est gratuit.", other: "Les autres catégories", lang: "Langue", updated: "Mis à jour le",
        desc: c => c.lead[0] },
  en: { home: "Home", dir: "Coffee directory", hubTitle: "Coffee directory for Tunisia", hubLead: "Quickly find an equipment seller, a roaster or a technician for your café, anywhere in Tunisia.",
        search: "Search a name, a city, a brand…", region: "Region", allRegions: "All regions", allTypes: "All", count: n => `${n} listing${n > 1 ? "s" : ""}`, none: "No results. Try another word or region.",
        call: "Call", site: "Website", fb: "Facebook", ig: "Instagram", mail: "Email", entries: "listings", see: "See the list",
        note: "Independent directory, built from information the businesses publish themselves (business page, website, shop phone). Being listed does not mean a partnership with Formosa Espresso. Please check details before you visit.",
        addH: "Is your business missing, or is something wrong?", addP: "Write to us to add, correct or remove a listing. It’s free.", other: "Other categories", lang: "Language", updated: "Updated on",
        desc: c => c.lead[1] },
  ar: { home: "الرئيسية", dir: "دليل القهوة", hubTitle: "دليل القهوة في تونس", hubLead: "اعثر بسرعة على بائع معدات أو محمصة أو فني لمقهاك، في كامل تونس.",
        search: "ابحث عن اسم أو مدينة أو علامة…", region: "الولاية", allRegions: "كل الولايات", allTypes: "الكل", count: n => `${n} عنوان`, none: "لا توجد نتائج. جرّب كلمة أو ولاية أخرى.",
        call: "اتصل", site: "الموقع", fb: "فيسبوك", ig: "إنستغرام", mail: "البريد", entries: "عنوان", see: "عرض القائمة",
        note: "دليل مستقل، مبني على معلومات تنشرها الشركات بنفسها (صفحة مهنية، موقع، هاتف المحل). الظهور هنا لا يعني شراكة مع Formosa Espresso. تحقّق من المعلومات قبل التنقل.",
        addH: "شركتك غير موجودة أو هناك معلومة خاطئة؟", addP: "راسلنا لإضافة أو تصحيح أو حذف بطاقة. مجانًا.", other: "الأصناف الأخرى", lang: "اللغة", updated: "آخر تحديث",
        desc: c => c.lead[2] }
};

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rel = (from, to) => { const r = path.posix.relative(path.posix.dirname(from), to); return r || path.posix.basename(to); };
const relDir = (from, toDir) => (path.posix.relative(path.posix.dirname(from), toDir.replace(/\/$/, "")) || ".") + "/";
const homeHref = (from, l) => { const up = rel(from, "index.html").replace(/index\.html$/, ""); return (up || "./") + (l === "fr" ? "" : "?lang=" + l); };
const homeUrl = l => SITE + "/" + (l === "fr" ? "" : "?lang=" + l);
const tel = p => "tel:" + p.replace(/[^\d+]/g, "");
const fbHref = f => /^https?:/.test(f) ? f : "https://www.facebook.com/search/top?q=" + encodeURIComponent(f);
const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function css(l) {
  return `:root{--ground:#fff;--panel:#F4F4F1;--ink:#161616;--muted:#5f5f5b;--line:#E3E3DE;--accent:#7A2E1F;--wa:#1F7A45;--font:"Instrument Sans",${l === "ar" ? '"IBM Plex Sans Arabic",' : ""}"Segoe UI",system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root{--ground:#111110;--panel:#1B1B19;--ink:#EDEDE8;--muted:#A3A39C;--line:#2C2C29;--accent:#D9826B}}
*{box-sizing:border-box}body{margin:0;background:var(--ground);color:var(--ink);font-family:var(--font);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit}img{max-width:100%;display:block}
.wrap{max-width:1180px;margin:0 auto;padding-inline:clamp(16px,4vw,40px)}
header{border-bottom:1px solid var(--line)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:68px}
.logo{font-size:1.3rem;text-decoration:none;letter-spacing:-.02em;display:inline-flex;align-items:center;gap:10px}.logo b{font-weight:600}.logo img{height:38px;width:auto}.logo picture{flex:none}.logo span{white-space:nowrap}
.langs{display:flex;gap:4px}.langs a{padding:8px 10px;font-size:.85rem;text-decoration:none;border:1px solid var(--line);min-width:44px;text-align:center}.langs a[aria-current]{background:var(--ink);color:var(--ground);border-color:var(--ink)}
.crumbs{font-size:.85rem;color:var(--muted);margin:20px 0 0}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
.intro{max-width:760px;padding-block:24px 8px}
h1{font-size:clamp(1.9rem,5vw,3rem);line-height:1.1;letter-spacing:-.02em;font-weight:500;margin:10px 0 14px}
.lead{font-size:1.12rem;color:var(--muted);margin:0 0 8px}.upd{font-size:.82rem;color:var(--muted)}
h2{font-size:1.3rem;font-weight:600;letter-spacing:-.01em;line-height:1.25;margin:0 0 .4em}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}.tabs a{padding:10px 14px;border:1px solid var(--line);text-decoration:none;font-size:.92rem;min-height:44px;display:inline-flex;align-items:center}.tabs a[aria-current]{background:var(--ink);color:var(--ground);border-color:var(--ink)}
.filters{background:var(--ground);display:flex;flex-wrap:wrap;gap:10px;padding:14px 0;border-bottom:1px solid var(--line);margin-top:18px}
.filters input,.filters select{font:inherit;font-size:1rem;min-height:46px;padding:0 12px;border:1px solid var(--line);background:var(--ground);color:var(--ink);border-radius:0}
.filters input{flex:1 1 260px}.filters select{flex:0 1 220px}
.chips{display:flex;flex-wrap:wrap;gap:6px;width:100%}.chips button{font:inherit;font-size:.88rem;min-height:38px;padding:0 12px;border:1px solid var(--line);background:var(--ground);color:var(--ink);cursor:pointer}.chips button[aria-pressed=true]{background:var(--ink);color:var(--ground);border-color:var(--ink)}
.count{font-size:.88rem;color:var(--muted);margin:14px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:14px;padding-bottom:28px}
.card{border:1px solid var(--line);padding:18px 18px 16px;display:flex;flex-direction:column;gap:6px}
.card h3{font-size:1.08rem;font-weight:600;margin:0;line-height:1.3}
.meta{font-size:.86rem;color:var(--muted)}.tag{display:inline-block;font-size:.75rem;padding:2px 8px;background:var(--panel);margin-inline-end:6px}
.card p{margin:0;font-size:.95rem}
.links{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:8px}.links a{font-size:.86rem;text-decoration:none;border:1px solid var(--line);padding:7px 10px;min-height:38px;display:inline-flex;align-items:center;gap:6px}.links a.call{background:var(--ink);color:var(--ground);border-color:var(--ink)}
.none{padding:24px 0;color:var(--muted)}
.cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;padding-block:24px 8px}.cats a{display:block;border:1px solid var(--line);padding:22px;text-decoration:none}.cats a:hover{border-color:var(--ink)}.cats p{color:var(--muted);margin:0 0 10px;font-size:.95rem}.cats b{color:var(--accent);font-weight:600}
.note{font-size:.88rem;color:var(--muted);border-top:1px solid var(--line);padding-top:18px;max-width:760px}
.cta{background:var(--panel);padding:24px 26px;margin:22px 0 48px}.cta p{color:var(--muted);margin:0 0 14px}
.btns{display:flex;flex-wrap:wrap;gap:10px}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;background:var(--ink);color:var(--ground)!important;text-decoration:none;font-weight:600}.btn.wa{background:var(--wa);color:#fff!important}
footer{background:#161616;color:#c9c9c2;font-size:.85rem;padding:28px 0}footer .wrap{display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}
@media (min-width:760px){.filters{position:sticky;top:0;z-index:2}}
bdi{unicode-bidi:isolate}`;
}

function page({ l, cur, alt, title, desc, crumbs, body, ld }) {
  const u = UI[l], A = rel(cur, "img/x").replace(/img\/x$/, "");
  const url = `${SITE}/${cur.replace(/index\.html$/, "")}`;
  const langs = LANGS.map(x => `<a href="${esc(rel(cur, alt[x]).replace(/index\.html$/, "") || "./")}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="page"' : ""}>${x === "ar" ? "عربي" : x.toUpperCase()}</a>`).join("");
  const crumbHtml = crumbs.map(([t, h], i) => i === crumbs.length - 1 ? `<span aria-current="page">${esc(t)}</span>` : `<a href="${esc(h)}">${esc(t)}</a>`).join(" / ");
  return `<!doctype html>
<html lang="${l}" dir="${l === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Formosa Espresso</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE}/${alt[x].replace(/index\.html$/, "")}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}/${alt.fr.replace(/index\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Formosa Espresso">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#161616">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600${l === "ar" ? "&family=IBM+Plex+Sans+Arabic:wght@400;500;600" : ""}&display=swap">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<style>
${css(l)}
</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="${esc(homeHref(cur, l))}" dir="ltr" aria-label="Formosa Espresso"><picture><source srcset="${A}img/logo/mark-bold-light.svg" media="(prefers-color-scheme: dark)"><img src="${A}img/logo/mark-bold.svg" alt="" width="23" height="40"></picture><span><b>formosa</b> espresso</span></a>
<nav class="langs" aria-label="${u.lang}">${langs}</nav></div></header>
<main class="wrap">
<nav class="crumbs" aria-label="breadcrumb">${crumbHtml}</nav>
${body}
</main>
<footer><div class="wrap"><span>© 2026 Formosa Espresso.</span><span><bdi dir="ltr">${MAIL}</bdi> · <bdi dir="ltr">+886 973 872 881</bdi></span></div></footer>
<script data-goatcounter="https://amineformosa.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`;
}

const addBox = (l) => { const u = UI[l]; return `<section class="cta"><h2>${esc(u.addH)}</h2><p>${esc(u.addP)}</p><div class="btns"><a class="btn wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a><a class="btn" href="mailto:${MAIL}">${esc(u.mail)}</a></div></section>`; };

function card(it, l) {
  const i = LI[l], u = UI[l];
  const links = [];
  (it.p || []).forEach((p, k) => links.push(`<a class="${k === 0 ? "call" : ""}" href="${tel(p)}">${esc(k === 0 ? u.call : "")}<bdi dir="ltr">${esc(p)}</bdi></a>`));
  if (it.w) links.push(`<a href="${esc(it.w)}" target="_blank" rel="noopener nofollow">${u.site}</a>`);
  if (it.fb) links.push(`<a href="${esc(fbHref(it.fb))}" target="_blank" rel="noopener nofollow">${u.fb}</a>`);
  if (it.ig) links.push(`<a href="${esc(it.ig)}" target="_blank" rel="noopener nofollow">${u.ig}</a>`);
  if (it.m) links.push(`<a href="mailto:${esc(it.m)}">${u.mail}</a>`);
  const place = [it.c, GOV[it.g][i]].filter(Boolean);
  const hay = fold([it.n, it.c, GOV[it.g].join(" "), it.d.join(" ")].join(" "));
  return `<article class="card" data-g="${it.g}" data-t="${it.tag || ""}" data-s="${esc(hay)}"><h3><bdi>${esc(it.n)}</bdi></h3><div class="meta">${it.tag ? `<span class="tag">${esc(TAGS[it.tag][i])}</span>` : ""}<bdi>${esc(place.join(" · "))}</bdi></div><p>${esc(it.d[i])}</p>${links.length ? `<div class="links">${links.join("")}</div>` : ""}</article>`;
}

const SCRIPT = `<script>(function(){var q=document.getElementById("q"),r=document.getElementById("r"),cards=[].slice.call(document.querySelectorAll(".card")),cnt=document.getElementById("cnt"),none=document.getElementById("none"),t="",fmt=JSON.parse(cnt.dataset.f);
function fold(s){return s.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase()}
function run(){var w=fold(q.value.trim()),g=r.value,n=0;cards.forEach(function(c){var ok=(!w||c.dataset.s.indexOf(w)>-1)&&(!g||c.dataset.g===g||c.dataset.g==="all")&&(!t||c.dataset.t===t);c.hidden=!ok;if(ok)n++});cnt.textContent=(n===1?fmt[0]:fmt[1]).replace("#",n);none.hidden=n>0}
q.addEventListener("input",run);r.addEventListener("change",run);
document.querySelectorAll(".chips button").forEach(function(b){b.addEventListener("click",function(){t=b.dataset.t;document.querySelectorAll(".chips button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});run()})});run()})();</script>`;

const sitemapUrls = [];
const keys = Object.keys(CATS);

for (const l of LANGS) {
  const u = UI[l], i = LI[l];
  /* page d'accueil de l'annuaire */
  {
    const cur = HUB[l];
    const crumbs = [[u.home, homeHref(cur, l)], [u.dir, null]];
    const cats = keys.map(k => { const c = CATS[k]; return `<a href="${esc(rel(cur, c.slug[l]))}"><h2>${esc(c.short[i])}</h2><p>${esc(c.lead[i])}</p><b>${c.items.length} ${esc(u.entries)} →</b></a>`; }).join("");
    const body = `<section class="intro"><h1>${esc(u.hubTitle)}</h1><p class="lead">${esc(u.hubLead)}</p><p class="upd">${u.updated} ${TODAY}</p></section>
<div class="cats">${cats}</div>
<p class="note">${esc(u.note)}</p>
${addBox(l)}`;
    const ld = { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: u.hubTitle, description: u.hubLead, inLanguage: l, url: `${SITE}/${HUBURL[l]}`, publisher: { "@type": "Organization", name: "Formosa Espresso", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: u.home, item: homeUrl(l) }, { "@type": "ListItem", position: 2, name: u.dir, item: `${SITE}/${HUBURL[l]}` }] }] };
    write(cur, page({ l, cur, alt: HUB, title: u.hubTitle, desc: u.hubLead, crumbs, body, ld }));
    sitemapUrls.push([HUB, l]);
  }
  /* une page par catégorie */
  for (const k of keys) {
    const c = CATS[k], cur = c.slug[l], title = c.title[i];
    const hubHref = rel(cur, HUB[l]).replace(/index\.html$/, "") || "./";
    const crumbs = [[u.home, homeHref(cur, l)], [u.dir, hubHref], [c.short[i], null]];
    const tabs = keys.map(k2 => `<a href="${esc(rel(cur, CATS[k2].slug[l]))}"${k2 === k ? ' aria-current="page"' : ""}>${esc(CATS[k2].short[i])}</a>`).join("");
    const usedGov = Object.keys(GOV).filter(g => g !== "all" && c.items.some(it => it.g === g));
    const usedTags = Object.keys(TAGS).filter(t => c.items.some(it => it.tag === t));
    const chips = usedTags.length > 1 ? `<div class="chips"><button type="button" data-t="" aria-pressed="true">${esc(u.allTypes)}</button>${usedTags.map(t => `<button type="button" data-t="${t}" aria-pressed="false">${esc(TAGS[t][i])}</button>`).join("")}</div>` : "";
    const items = [...c.items].sort((a, b) => (b.p || b.w ? 1 : 0) - (a.p || a.w ? 1 : 0));
    const f = [u.count(1).replace("1", "#"), u.count(2).replace("2", "#")];
    const body = `<section class="intro"><h1>${esc(title)}</h1><p class="lead">${esc(c.lead[i])}</p><p class="upd">${u.updated} ${TODAY}</p></section>
<nav class="tabs" aria-label="${esc(u.dir)}">${tabs}</nav>
<div class="filters"><input id="q" type="search" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"><select id="r" aria-label="${esc(u.region)}"><option value="">${esc(u.allRegions)}</option>${usedGov.map(g => `<option value="${g}">${esc(GOV[g][i])}</option>`).join("")}</select>${chips}</div>
<p class="count" id="cnt" aria-live="polite" data-f="${esc(JSON.stringify(f))}">${esc(u.count(items.length))}</p>
<div class="grid">${items.map(it => card(it, l)).join("")}</div>
<p class="none" id="none" hidden>${esc(u.none)}</p>
<p class="note">${esc(u.note)}</p>
${addBox(l)}
${SCRIPT}`;
    const url = `${SITE}/${cur}`;
    const ld = { "@context": "https://schema.org", "@graph": [
      { "@type": "CollectionPage", name: title, description: c.lead[i], inLanguage: l, url, isPartOf: `${SITE}/${HUBURL[l]}`,
        mainEntity: { "@type": "ItemList", numberOfItems: c.items.length, itemListElement: c.items.map((it, n) => ({ "@type": "ListItem", position: n + 1, item: { "@type": "LocalBusiness", name: it.n, address: { "@type": "PostalAddress", addressLocality: it.c || GOV[it.g][0], addressCountry: "TN" }, ...(it.p ? { telephone: it.p[0] } : {}), ...(it.w ? { url: it.w } : {}) } })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: u.home, item: homeUrl(l) }, { "@type": "ListItem", position: 2, name: u.dir, item: `${SITE}/${HUBURL[l]}` }, { "@type": "ListItem", position: 3, name: c.short[i], item: url }] }] };
    write(cur, page({ l, cur, alt: c.slug, title, desc: c.lead[i], crumbs, body, ld }));
    if (l === "fr") sitemapUrls.push([c.slug, null]);
  }
}

function write(p, s) { const f = path.join(ROOT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); }

/* sitemap : retire les anciennes entrées de l'annuaire puis les ajoute */
const sm = path.join(ROOT, "sitemap.xml");
let xml = fs.readFileSync(sm, "utf8");
xml = xml.replace(/  <url><loc>https:\/\/formosaespresso\.com\/(annuaire\/|en\/directory\/|ar\/directory\/)[\s\S]*?<\/url>\n/g, "");
const groups = [HUB, ...keys.map(k => CATS[k].slug)];
const entries = [];
for (const g of groups) {
  const loc = x => `${SITE}/${g[x].replace(/index\.html$/, "")}`;
  const alts = [...LANGS.map(x => [x, loc(x)]), ["x-default", loc("fr")]];
  for (const l of LANGS) entries.push(`  <url><loc>${loc(l)}</loc><lastmod>${TODAY}</lastmod>\n${alts.map(([h, u2]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${u2}"/>`).join("\n")}\n  </url>\n`);
}
xml = xml.replace("</urlset>", entries.join("") + "</urlset>");
fs.writeFileSync(sm, xml);
console.log(`OK: ${LANGS.length * (1 + keys.length)} pages d'annuaire, ${keys.map(k => CATS[k].items.length).join(" + ")} fiches`);
