import { content, path, plans, repository, issueTracker } from './content.mjs'
const icons = {
  terminal: 'M4 5l7 7-7 7 M13 19h7',
  folder: 'M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 10h18',
  activity: 'M2 12h5l3.5-9 4 18 3-9H22',
  server: 'M3 4h18v6H3z M3 14h18v6H3z M7 7h1 M7 17h1',
  arrow: 'M4 12h16 M13 5l7 7-7 7',
  external: 'M5 19L19 5 M6 5h13v13',
  expand: 'M4 10V4h6 M14 4h6v6 M20 14v6h-6 M10 20H4v-6',
  menu: 'M3 7h18 M3 17h18',
  close: 'M5 5l14 14 M19 5L5 19',
  shield: 'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z M8 12l3 3 5-6',
  browser: 'M3 4h18v16H3z M3 9h18 M6 6.5h.5 M9 6.5h.5',
  route:
    'M4 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M20 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M7 5h9a3.5 3.5 0 1 1 0 7H8a3.5 3.5 0 1 0 0 7h9',
  copy: 'M9 9h11v12H9z M15 6V3H4v12h2',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c7 6 7 14 0 20-7-6-7-14 0-20',
  code: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
  book: 'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2z M12 6v15',
}
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
const esc = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const brand = (lang) =>
  `<a href="${path(lang)}" class="wordmark"><img width="37" height="37" src="/assets/dn7.svg" alt="">DN7</a>`
const outside = (href, label, style = '') =>
  `<a class="external ${style}" href="${href}">${label} ${icon('external')}</a>`

function header(lang, page, c) {
  const other = lang === 'zh' ? 'en' : 'zh'
  const links = Object.entries(c.nav)
    .map(([key, title]) => {
      const href = key === 'plans' ? path(lang) + '#plans' : path(lang, key)
      return `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${title}</a>`
    })
    .join('')
  const app = outside('https://app.dn7.cn', c.app)
  return `<a class="skip" href="#content">${c.skip}</a>
 <header class="mast"><div class="wrap bar">
 ${brand(lang)}
 <nav class="nav" aria-label="${c.navigate}">${links}${app}</nav>
 <div class="tools">
 <a class="language" href="${path(other, page)}" lang="${other === 'en' ? 'en' : 'zh-CN'}" title="${c.languageLabel}">${icon('globe')}${c.switchLanguage}</a>
 ${outside(repository, 'GitHub', 'gh')}
 </div>
 <details class="hamburger"><summary aria-label="${c.menu}">${icon('menu')}${icon('close')}</summary>
 <nav aria-label="${c.navigate}">${links}${app}${outside(repository, 'GitHub')}</nav>
 </details></div></header>`
}

function footer(lang, c) {
  return `<footer class="bottom"><div class="wrap footer">
 <div>${brand(lang)}<span>${c.name}</span>
 <a lang="zh-CN" href="https://beian.miit.gov.cn/">沪ICP备2026021336号</a></div>
 <nav><a href="${path(lang, 'guide')}#docs">${c.docs}</a>
 <a href="${path(lang, 'updates')}">${c.nav.updates}</a>
 ${outside(issueTracker, c.support)}${outside(repository, 'GitHub')}</nav>
 </div></footer>`
}

function preview(lang, c) {
  const screens = c.views
    .map(({ id, alt }, i) => {
      const base = `/assets/preview/${lang}-${id}`
      return `<figure class="shot" data-view="${id}">
   <a class="zoom" href="${base}.png" aria-label="${c.expand} · ${c.views[i].label}">${icon('expand')}</a>
   <picture>
    <source media="(max-width:580px)" srcset="${base}-small.png" width="398" height="510">
    <img width="1080" height="620" loading="${i ? 'lazy' : 'eager'}" src="${base}.png" alt="${esc(alt)}">
   </picture>
  </figure>`
    })
    .join('')
  const selectors = c.views
    .map(
      (
        { id, label, compact, icon: name },
        i,
      ) => `<input class="choice" type="radio" name="screen" value="${id}" id="view-${id}"${i ? '' : ' checked'}>
 <label for="view-${id}">${icon(name)}${compact ? `<span class="view-label">${label}</span><span class="view-compact">${compact}</span>` : label}</label>`,
    )
    .join('')
  return `<div class="showcase">
 <fieldset class="preview">
 <legend class="sr">${c.preview}</legend>
 ${selectors}
 <div class="shots">${screens}</div>
 </fieldset>
 <div class="sample"><span>DN7 WebApp</span><i></i>${c.demo}</div>
 </div>
 <dialog class="lightbox" aria-label="${c.expand}"><div class="lightbar"><span>DN7 WebApp · ${c.demo}</span><button type="button" aria-label="${c.close}">${icon('close')}</button></div><div class="magnify"></div></dialog>`
}

// Structural lines behind the preview follow the two elbows of the brand mark.
function routingArt() {
  const pattern = Array.from({ length: 18 }, (_, i) => {
    const x = 18 * i
    return `<path d="M${440 + x} -25v145l${380 + x / 4} 250v340l245 164"/>`
  }).join('')
  return `<svg class="traces" viewBox="0 0 1120 880" fill="none" aria-hidden="true" preserveAspectRatio="none">
 <g stroke="currentColor" stroke-width=".9">${pattern}</g>
 <path d="M494 -12V121L887 374V715L1128 879" stroke="#5b8aff" stroke-width="1.6"/>
 <circle cx="494" cy="75" r="4" fill="#bed1ff"/><circle cx="935" cy="748" r="4" fill="#adceff"/>
 </svg>`
}

function hero(lang, c) {
  return `<section class="hero" aria-labelledby="headline">
 <div class="backdrop" aria-hidden="true">${routingArt()}</div>
 <div class="wrap stage">
 <div class="pitch">
 <div class="eyebrow"><i></i>${c.category}</div>
 <h1 id="headline">${c.heading[0]}<br>${c.heading[1]}<span class="cursor" aria-hidden="true"></span></h1>
 <p class="lead">${c.intro}</p>
 <div class="actions">
 <a class="primary" href="${path(lang, 'guide')}">${c.start}${icon('arrow')}</a>
 ${outside(repository + '/DN7-WebApp', c.source, 'secondary')}
 </div>
 <p class="status">${c.availability}</p>
 </div>
 ${preview(lang, c)}
 </div>
 </section>`
}

function architecture(lang, c) {
  const lane = (nodes) =>
    `<div class="lane">${nodes.map(([iconName, title]) => `<span>${icon(iconName)}${title}</span>`).join('<i aria-hidden="true"></i>')}</div>`
  const lanes = {
    SSH: lane([
      ['browser', c.browser],
      ['route', 'Relay'],
      ['terminal', c.target],
    ]),
    AGENT: lane([
      ['activity', c.agent],
      ['server', 'Server'],
      ['browser', c.browser],
    ]),
  }
  return `<section class="architecture" aria-labelledby="ways">
 <div class="wrap layout">
 <div class="section-heading">
 <div class="eyebrow"><i></i>${c.connections}</div>
 <h2 id="ways">${c.routeHeading}</h2><p>${c.routeLead}</p>
 <a href="${path(lang, 'guide')}#docs" class="text-link">${c.docs} ${icon('arrow')}</a>
 </div>
 <div class="routes">${c.routes
   .map(
     (route) => `<article>
 <h3>${route.name}</h3>${lanes[route.tag]}<p>${route.description}</p>${route.files ? `<p>${route.files}</p>` : ''}
 </article>`,
   )
   .join('')}</div>
 <div class="notice">${icon('shield')}<p>${c.trust} ${c.roadmap}</p></div>
 </div></section>`
}

function pricing(c) {
  const pro = plans.find((plan) => plan.name === 'Pro')
  const end = Date.parse(pro.offer.endsAt)
  const date = new Intl.DateTimeFormat(c.locale, { dateStyle: 'long', timeZone: 'Asia/Shanghai' })
  const terms = (interval) => {
    const rate = (plan) => `¥${plan[interval]}/${c[interval]}`
    return `<span class="${interval}">${c.proOffer(rate(pro.offer), rate(pro), date.format(end - 1), date.format(end))}</span>`
  }
  const prices = (entry) =>
    ['month', 'year']
      .map(
        (interval) =>
          `<span class="cost ${interval}"><span>¥</span>${entry[interval]}<small> / ${c[interval]}</small></span>`,
      )
      .join('')
  const cell = (plan) =>
    plan.offer
      ? `<td><span class="regular">${prices(plan)}</span><span class="discount" hidden>${prices(plan.offer)}</span></td>`
      : `<td>${prices(plan)}</td>`
  return `<section id="plans" aria-labelledby="plan-heading"><div class="wrap layout">
 <div class="section-heading"><div class="eyebrow"><i></i>Free / Pro / Ultra</div><h2 id="plan-heading">${c.plansTitle}</h2>
 <p>${c.plansIntro}</p><p class="fine">${c.plansNote}</p></div>
 <fieldset class="pricing">
 <legend class="sr">${c.period}</legend>
 <input class="choice" type="radio" id="monthly" name="interval" checked>
 <label for="monthly">${c.monthly}</label>
 <input class="choice" type="radio" id="annual" name="interval">
 <label for="annual">${c.yearly}</label>
 <p class="offer" data-ends-at="${pro.offer.endsAt}">${terms('month')}${terms('year')}</p>
 <table><caption class="sr">${c.plansTitle}</caption>
 <thead><tr><th scope="col">${c.access}</th>${plans.map((p) => `<th scope="col">${p.name}</th>`).join('')}</tr></thead>
 <tbody>
 <tr><th scope="row"><span class="month">${c.monthly}</span><span class="year">${c.yearly}</span></th>${plans.map(cell).join('')}</tr>
 <tr><th scope="row">${c.bandwidth}</th>${plans.map((p) => `<td>${c.bandwidthLabels[p.speed]}</td>`).join('')}</tr>
 <tr><th scope="row">${c.scheduling}</th>${plans.map((p) => `<td>${c.schedulingLabels[p.order]}</td>`).join('')}</tr>
 <tr><th scope="row">${c.networks}</th>${plans.map((p) => `<td>${p.networks}</td>`).join('')}</tr>
 </tbody></table>
 <p class="network-note">${c.networkPolicy}</p>
 </fieldset></div></section>`
}
function support(lang, c) {
  return `<div class="under wrap"><a class="text-link" href="${path(lang)}">${c.back} ${icon('arrow')}</a>${outside(issueTracker, c.support)}</div>`
}
function guide(lang, c) {
  return `<div class="wrap reference">
 <div class="section-heading"><div class="eyebrow"><i></i>${c.nav.guide}</div><h1>${c.guideTitle}</h1><p class="lead">${c.guideLead}</p></div>
 <div class="instructions"><p>${c.prerequisites}</p>
 <ol>${c.guideSteps
   .map(
     (step, i) => `<li id="step-${i + 1}"><h2>${step.name}</h2><p>${step.body}</p>
 ${
   step.code
     ? `<div class="code"><header><span>${i ? 'DN7-WebApp' : 'DN7-Server'}</span>
 <button type="button" class="copy" data-done="${c.copied}" data-fail="${c.copyFail}" hidden>${icon('copy')}<span aria-live="polite">${c.copy}</span></button></header><pre tabindex="0"><code>${esc(step.code)}</code></pre></div>`
     : `<code class="address">${step.link}</code>`
 }
 </li>`,
   )
   .join('')}</ol>
 <section id="questions"><h2>${c.questionsTitle}</h2>
 ${c.questions.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('')}
 </section>
 <section id="docs"><h2>${c.verification}</h2><p>${c.verificationLead}</p>
 <ul class="resources">${c.resources.map(([project, summary, location = lang === 'zh' ? '/blob/main/README.zh-CN.md' : '']) => `<li><a href="${repository}/DN7-${project}${location}"><strong>DN7-${project}</strong><span>${summary}</span>${icon('external')}</a></li>`).join('')}</ul>
 <p>${outside(repository + '/.github/blob/main/verification/' + (lang === 'zh' ? 'README.zh-CN.md' : 'README.md'), c.verifyStack)}</p>
 </section></div></div>${support(lang, c)}`
}

function changes(lang, c) {
  const formatter = new Intl.DateTimeFormat(c.locale, { dateStyle: 'long', timeZone: 'UTC' })
  const entries = c.changes
    .map(([date, project, sha, title, body], index) => {
      const stamp =
        c.changes[index - 1]?.[0] === date
          ? ''
          : `<time datetime="${date}">${formatter.format(new Date(date))}</time>`
      const source = outside(
        repository + '/DN7-' + project + '/commit/' + sha,
        c.viewCode + ' · ' + sha.slice(0, 7),
      )
      return `${stamp}<article><span>DN7-${project}</span><h2>${title}</h2><p>${body}</p>${source}</article>`
    })
    .join('')
  return `<div class="wrap reference">
 <div class="section-heading"><div class="eyebrow"><i></i>DN7 / Log</div><h1>${c.changesTitle}</h1><p class="lead">${c.changesLead}</p></div>
 <div class="entries">${entries}</div></div>${support(lang, c)}`
}

export function render(lang, page) {
  const c = content(lang)
  const body =
    page === 'home'
      ? hero(lang, c) + architecture(lang, c) + pricing(c)
      : page === 'guide'
        ? guide(lang, c)
        : changes(lang, c)
  return `<!doctype html>
<html lang="${c.locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#090c12">
<meta name="description" content="${esc(c.description[page])}">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<title>${c.title[page]}</title>
<link rel="alternate" hreflang="zh-CN" href="${path('zh', page)}">
<link rel="alternate" hreflang="en" href="${path('en', page)}">
<link rel="icon" href="/assets/dn7.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/site.css">
<script defer src="/site.js"></script>
</head>
<body>${header(lang, page, c)}<main id="content">${body}</main>${footer(lang, c)}</body></html>
`
}
