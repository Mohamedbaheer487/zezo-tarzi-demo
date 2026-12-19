/* Nova engine v2 - website. Arabic first, English switch. All content comes from data.js (C). */
(() => {
const BASE = {
 ar: {
  navServices: 'الخدمات', navWorks: 'لقطات حقيقية', navWall: 'الصور', navReviews: 'آراء الضيوف', navVisit: 'المكان', navBook: 'احجز الآن',
  inc: 'تشمل', svBook: 'احجز هذه', svAsk: 'اسأل على واتساب', svWatch: 'الفيديو الأصلي', watchFull: 'شاهد الأصل',
  rvTr: 'مترجمة من تقييمات جوجل', rvG: 'Google',
  fName: 'الاسم', fPhone: 'رقم الموبايل أو واتساب', fServices: 'اختر ما تريد', svErr: 'اختر شيئًا واحدًا على الأقل.', fNotes: 'ملاحظات', fNotesPh: '',
  fSubmit: 'أرسل الطلب', fFine: 'نرد عليك على واتساب أو بالتليفون. لا يوجد دفع أونلاين.',
  okTitle: 'وصلنا طلبك.', okSub: 'هنتواصل معاك قريبًا للتأكيد. تقدر كمان تبعت الطلب على واتساب علشان يوصل أسرع.', okWa: 'أرسل على واتساب', okAgain: 'طلب جديد', refTxt: 'رقم الطلب',
  vMap: 'الاتجاهات على الخريطة', vCall: 'اتصل', vWa: 'واتساب', vAddr: 'العنوان', vHours: 'المواعيد', vPhone: 'التليفون',
  anyTime: 'أي وقت', waMsg: 'السلام عليكم، طلب جديد من الموقع', ask: 'السلام عليكم، عايز أسأل عن: ', phoneBad: 'اكتب رقمًا صحيحًا'
 },
 en: {
  navServices: 'Services', navWorks: 'Real moments', navWall: 'Photos', navReviews: 'Reviews', navVisit: 'Find us', navBook: 'Book now',
  inc: 'Includes', svBook: 'Book this', svAsk: 'Ask on WhatsApp', svWatch: 'Original video', watchFull: 'See original',
  rvTr: 'From Google reviews', rvG: 'Google',
  fName: 'Name', fPhone: 'Mobile or WhatsApp', fServices: 'What would you like?', svErr: 'Pick at least one.', fNotes: 'Notes', fNotesPh: '',
  fSubmit: 'Send request', fFine: 'We reply on WhatsApp or by phone. No online payment.',
  okTitle: 'Request received.', okSub: 'We will contact you soon to confirm. You can also send it on WhatsApp for a faster reply.', okWa: 'Send on WhatsApp', okAgain: 'New request', refTxt: 'Request no.',
  vMap: 'Directions on the map', vCall: 'Call', vWa: 'WhatsApp', vAddr: 'Address', vHours: 'Hours', vPhone: 'Phone',
  anyTime: 'Any time', waMsg: 'Hello, a new request from the website', ask: 'Hello, I want to ask about: ', phoneBad: 'Enter a valid number'
 }
};
const T = { ar: Object.assign({}, BASE.ar, C.T.ar), en: Object.assign({}, BASE.en, C.T.en) };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LK = C.key + '_lang';
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || C.lang || 'ar';
if (!T[lang]) lang = 'ar';
const t = k => T[lang][k] ?? k;
const nm = o => o ? (lang === 'ar' ? (o.ar ?? o.en) : (o.en ?? o.ar)) : '';
const dsc = o => lang === 'ar' ? o.dAr : o.dEn;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const wa = msg => C.wa ? 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent(msg) : C.dm;
const vsrc = k => 'media/v/' + k + '.mp4', vpos = k => 'media/v/' + k + '.jpg';
const thumb = s => s.img || vpos(s.v);
let cur = C.services[0].id;
const picked = new Set();

const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '150px' });
const watch = r => $$('video', r).forEach(v => io.observe(v));
const ctx = () => ({ lang, t, nm, esc, wa, C, DB, $, $$, book: id => { picked.add(id); form(); $('#book').scrollIntoView({ behavior: 'smooth' }); }, watch });

function hero() {
 const H = C.hero, el = $('#hero');
 el.classList.toggle('cine', H.mode === 'cine');
 $('#heroMedia').innerHTML = H.v.map((k, i) => `<figure class="reel r${i + 1}"><video muted loop playsinline autoplay preload="${i === 1 ? 'auto' : 'metadata'}" poster="${vpos(k)}" src="${vsrc(k)}"></video>${H.cap ? `<figcaption>${nm(H.cap[i])}</figcaption>` : ''}</figure>`).join('') + (H.wide ? `<figure class="reel wide"><video muted loop playsinline autoplay preload="auto" poster="${vpos(H.wide)}" src="${vsrc(H.wide)}"></video></figure>` : '');
}

function render() {
 const de = document.documentElement; de.lang = lang; de.dir = lang === 'ar' ? 'rtl' : 'ltr';
 document.title = nm(C.title);
 $$('[data-t]').forEach(e => e.innerHTML = t(e.dataset.t));
 $$('[data-tph]').forEach(e => e.placeholder = t(e.dataset.tph));
 $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية';
 $$('.bname').forEach(e => e.textContent = nm(C.name)); $$('.bsub').forEach(e => e.textContent = nm(C.sub));
 $('#stats').innerHTML = (C.stats || []).map(s => `<li><b dir="ltr">${s.v}</b><span>${nm(s)}</span></li>`).join('');
 const mw = (C.marquee[lang] || C.marquee.en).map(c => `<span>${c}</span>`).join('<i>◆</i>');
 $('#mq').innerHTML = `<div>${mw}<i>◆</i></div><div>${mw}<i>◆</i></div>`;
 $('#svList').innerHTML = C.cats.map(c => `<div class="cat"><p>${nm(c)}</p>${C.services.filter(s => s.cat === c.id).map(s => `<button type="button" data-sv="${s.id}" class="${s.id === cur ? 'on' : ''}"><img src="${thumb(s)}" alt="" loading="lazy"><span>${nm(s)}</span></button>`).join('')}</div>`).join('');
 panel();
 $('#worksRow').innerHTML = C.works.map(w => `<figure class="work"><div class="vf"><video muted loop playsinline preload="none" poster="${vpos(w.v)}" data-src="${vsrc(w.v)}"></video></div><figcaption><b>${nm(w)}</b><span>${lang === 'ar' ? w.sAr : w.sEn}</span>${w.src ? `<a href="${w.src}" target="_blank" rel="noopener">${t('watchFull')} ↗</a>` : ''}</figcaption></figure>`).join('');
 $('#wall').innerHTML = C.wall.map(p => `<figure><img src="${p.img}" alt="${esc(nm(p))}" loading="lazy">${p.ar ? `<figcaption>${nm(p)}</figcaption>` : ''}</figure>`).join('');
 $('#why').innerHTML = C.why.map((w, i) => `<div class="why-c"><span class="n">0${i + 1}</span><h3>${nm(w)}</h3><p>${dsc(w)}</p></div>`).join('');
 $('#score').innerHTML = `<b>${C.rating}</b><span class="stars" aria-hidden="true">★★★★★</span><small>${nm(C.ratingTxt)}</small>`;
 $('#rvGrid').innerHTML = C.reviews.map(r => `<blockquote class="rv"><span class="stars">★★★★★</span><p>${esc(nm(r))}</p><cite>${esc(r.n)} · ${t('rvG')}${r.ar && lang === 'ar' && !r.native ? `<span class="orig">${t('rvTr')}</span>` : ''}</cite></blockquote>`).join('');
 const V = C.visit;
 $('#visitCard').innerHTML = `<h3>${nm(C.name)}</h3><dl><dt>${t('vAddr')}</dt><dd>${nm(V.addr)}</dd><dt>${t('vHours')}</dt><dd>${nm(V.hours)}</dd>${C.phoneShow ? `<dt>${t('vPhone')}</dt><dd><bdi dir="ltr">${C.phoneShow}</bdi></dd>` : ''}</dl>${V.note ? `<p class="mut">${nm(V.note)}</p>` : ''}<div class="vbtns"><a class="btn pri sm" href="${V.map}" target="_blank" rel="noopener">${t('vMap')}</a><a class="btn ghost sm" href="${wa(t('waMsg'))}" target="_blank" rel="noopener">${C.wa ? t('vWa') : nm(C.dmTxt)}</a>${C.phone ? `<a class="btn ghost sm" href="tel:${C.phone}">${t('vCall')}</a>` : ''}</div>`;
 if (!$('#mapF').src) $('#mapF').src = 'https://maps.google.com/maps?q=' + V.q + '&z=16&output=embed';
 $('#soc').innerHTML = (C.soc || []).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('');
 const cf = $('#callFoot'); if (C.phone) { cf.href = 'tel:' + C.phone; cf.innerHTML = `<bdi dir="ltr">${C.phoneShow}</bdi>`; } else { cf.href = wa(t('waMsg')); cf.textContent = C.wa ? 'WhatsApp' : nm(C.dmTxt); }
 $('#fab').href = wa(t('waMsg')); $('#mwa').href = wa(t('waMsg'));
 const mc = $('#mcall'); if (C.phone) mc.href = 'tel:' + C.phone; else mc.remove();
 $('#waLine').href = wa(t('waMsg')); $('#waLine').innerHTML = C.wa ? `WhatsApp · <bdi dir="ltr">${C.phoneShow || C.waShow}</bdi>` : nm(C.dmTxt);
 if (window.FEATURE) { $('#feature').innerHTML = FEATURE.render(ctx()); FEATURE.after && FEATURE.after(ctx()); }
 form();
 watch(document);
}

function panel() {
 const s = C.services.find(x => x.id === cur), med = s.v ? `<video muted loop playsinline autoplay preload="auto" poster="${vpos(s.v)}" src="${vsrc(s.v)}"></video>` : `<img src="${s.img}" alt="">`;
 $('#svPanel').innerHTML = `<div class="sv-vid">${med}${s.src ? `<a class="tag" href="${s.src}" target="_blank" rel="noopener">${t('svWatch')} ↗</a>` : ''}</div>
 <div class="sv-txt"><p class="kick">${nm(C.cats.find(c => c.id === s.cat))}</p><h3>${nm(s)}</h3><p class="lead">${dsc(s)}</p>
 ${s.meta ? `<div class="meta">${s.meta.map(m => `<span>${nm(m)}</span>`).join('')}</div>` : ''}
 <p class="inc">${t('inc')}</p><ul>${(lang === 'ar' ? s.incAr : s.incEn).map(i => `<li>${i}</li>`).join('')}</ul>
 <div class="cta"><button type="button" class="btn pri" data-bookfor="${s.id}">${t('svBook')}</button><a class="btn ghost" target="_blank" rel="noopener" href="${wa(t('ask') + nm(s))}">${t('svAsk')}</a></div></div>`;
 const v = $('#svPanel video'); if (v) v.play().catch(() => {});
}

function field(f) {
 const lab = `<span>${nm(f)}</span>`, ph = f.ph ? ` placeholder="${esc(nm(f.ph))}"` : '', cls = f.full ? ' class="full"' : '';
 const old = $('#bookForm [name="' + f.k + '"]')?.value;
 let h;
 if (f.type === 'select') h = `<select name="${f.k}">${f.opts.map(o => `<option value="${o.v}">${nm(o)}</option>`).join('')}</select>`;
 else if (f.type === 'times') h = `<select name="${f.k}">${['', ...f.opts].map(x => `<option value="${x}">${x || t('anyTime')}</option>`).join('')}</select>`;
 else if (f.type === 'textarea') h = `<textarea name="${f.k}" rows="2"${ph}></textarea>`;
 else h = `<input name="${f.k}" type="${f.type === 'number' ? 'number' : f.type || 'text'}"${f.type === 'number' ? ` min="${f.min ?? 1}" inputmode="numeric" dir="ltr"` : ''}${ph}${f.type === 'date' ? ` min="${DB.off(0)}"` : ''}>`;
 return { html: `<label${cls}>${lab}${h}</label>`, old };
}
function form() {
 $('#svChips').innerHTML = C.services.map(s => `<button type="button" class="chip ${picked.has(s.id) ? 'on' : ''}" data-chip="${s.id}">${nm(s)}</button>`).join('');
 $('#svLegend').textContent = nm(C.form.svcLabel) || t('fServices');
 const F = C.form.fields.map(field);
 $('#xFields').innerHTML = F.map(x => x.html).join('');
 C.form.fields.forEach((f, i) => { const e = $('#xFields [name="' + f.k + '"]'); const v = F[i].old; if (v) e.value = v; else if (f.type === 'date') e.value = DB.off(f.def ?? 1); else if (f.def !== undefined) e.value = f.def; });
}

document.addEventListener('click', e => {
 const b = e.target.closest('[data-sv]');
 if (b) { cur = b.dataset.sv; $$('[data-sv]').forEach(x => x.classList.toggle('on', x === b)); panel(); if (innerWidth < 900) { b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); setTimeout(() => $('#svPanel').scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); } return; }
 const c = e.target.closest('[data-chip]');
 if (c) { const id = c.dataset.chip; picked.has(id) ? picked.delete(id) : picked.add(id); c.classList.toggle('on'); $('#svErr').hidden = true; return; }
 const bf = e.target.closest('[data-bookfor]');
 if (bf) { ctx().book(bf.dataset.bookfor); }
});
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem(LK, lang); render(); };

$('#bookForm').addEventListener('submit', e => {
 e.preventDefault();
 const f = e.target, fd = Object.fromEntries(new FormData(f));
 let bad = false;
 const ph = fd.phone.replace(/\D/g, '');
 const okN = fd.name.trim().length > 1, okP = ph.length >= 8;
 f.elements.name.classList.toggle('bad', !okN); f.elements.phone.classList.toggle('bad', !okP);
 if (!okN || !okP) bad = true;
 if (C.form.svcReq !== false && !picked.size) { $('#svErr').hidden = false; bad = true; }
 C.form.fields.filter(x => x.req).forEach(x => { const el = f.elements[x.k]; const ok = String(fd[x.k] || '').trim().length > 0; el.classList.toggle('bad', !ok); if (!ok) bad = true; });
 if (bad) return;
 const rec = { name: fd.name.trim(), phone: ph, services: [...picked], source: 'website', notes: (fd.notes || '').trim() };
 C.form.fields.forEach(x => { if (x.k === 'date' || x.k === 'time') rec[x.k] = fd[x.k] || ''; else rec[x.k] = x.type === 'number' ? (+fd[x.k] || 0) : (fd[x.k] || '').trim(); });
 if (!rec.date) rec.date = DB.off(0);
 if (C.form.prep) C.form.prep(rec);
 const it = DB.add(rec);
 const sv = [...picked].map(id => nm(C.services.find(s => s.id === id))).join(lang === 'ar' ? '، ' : ', ');
 const lines = [`${t('waMsg')} (${it.id})`, `${t('fName')}: ${it.name}`];
 if (sv) lines.push(`${nm(C.form.svcLabel) || t('fServices')}: ${sv}`);
 C.form.fields.forEach(x => { const v = fd[x.k]; if (v) lines.push(`${nm(x)}: ${x.type === 'select' ? nm(x.opts.find(o => o.v === v)) : v}`); });
 if (rec.notes) lines.push(`${t('fNotes')}: ${rec.notes}`);
 $('#okWa').href = wa(lines.join('\n')); $('#okRef').textContent = t('refTxt') + ': ' + it.id;
 f.hidden = true; $('#bookDone').hidden = false; $('#bookDone').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('#okAgain').onclick = () => { const f = $('#bookForm'); f.reset(); picked.clear(); $('#xFields').innerHTML = ''; form(); f.hidden = false; $('#bookDone').hidden = true; };

const row = $('#worksRow');
const step = dir => row.scrollBy({ left: dir * ((row.querySelector('.work')?.offsetWidth || 280) + 18), behavior: 'smooth' });
$('#wkNext').onclick = () => step(lang === 'ar' ? -1 : 1);
$('#wkPrev').onclick = () => step(lang === 'ar' ? 1 : -1);
addEventListener('scroll', () => $('#top').classList.toggle('solid', scrollY > 40), { passive: true });
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .1 });
hero(); render();
$$('.head, .explorer, .why-c, .rv, .vcard, .book-wrap, .feat').forEach(x => { x.classList.add('rv-up'); rv.observe(x); });
})();
