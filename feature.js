/* zezo. tarzi - measurement guide: tap a point on the dress form to learn how to measure it, type your numbers, choose the garment, and send it. Saved to the client's file in the dashboard. */
window.FEATURE = (() => {
 const M = [
  { id: 'bust', x: 100, y: 92, ar: 'الصدر', en: 'Bust', hAr: 'لفي المازورة حوالين أعرض جزء في الصدر، وخليها مستقيمة من ورا.', hEn: 'Wrap the tape around the fullest part of the bust, level at the back.' },
  { id: 'waist', x: 100, y: 140, ar: 'الوسط', en: 'Waist', hAr: 'أضيق جزء في الوسط، فوق السُرة بشوية. ماتشديش المازورة.', hEn: 'The narrowest part of the waist, just above the navel. Keep the tape relaxed.' },
  { id: 'hips', x: 100, y: 190, ar: 'الأرداف', en: 'Hips', hAr: 'أعرض جزء في الأرداف وإنتي واقفة ورجليكي جنب بعض.', hEn: 'The fullest part of the hips, standing with feet together.' },
  { id: 'shoulder', x: 132, y: 56, ar: 'الكتف', en: 'Shoulder', hAr: 'من طرف الكتف للطرف التاني من ورا.', hEn: 'From one shoulder tip to the other, across the back.' },
  { id: 'sleeve', x: 160, y: 118, ar: 'الكُم', en: 'Sleeve', hAr: 'من طرف الكتف لحد الرسغ والإيد مفرودة.', hEn: 'From the shoulder tip to the wrist, arm relaxed.' },
  { id: 'length', x: 64, y: 260, ar: 'الطول', en: 'Length', hAr: 'من أعلى الكتف لحد المكان اللي عايزة الفستان يوصله، بالكعب اللي هتلبسيه.', hEn: 'From the top of the shoulder to where the dress should end, wearing the heels you will wear.' }
 ];
 const G = [{ id: 'evening', ar: 'فستان سواريه', en: 'Evening dress' }, { id: 'coat', ar: 'بالطو / جاكت', en: 'Coat / jacket' }, { id: 'abaya', ar: 'فستان / طقم', en: 'Dress / set' }, { id: 'alter', ar: 'تعديل على حاجة عندي', en: 'Alter something I own' }];
 const st = { pt: 'bust', vals: {}, g: 'evening', way: 'send' };
 const L = {
  ar: { kick: 'مقاساتك', title: 'خدي مقاساتك من البيت، <em>بخطوات بسيطة.</em>', sub: 'دوسي على أي نقطة على المانيكان تعرفي تقيسيها إزاي، واكتبي الرقم. أو احجزي وإحنا ناخد المقاسات في المحل.', how: 'إزاي تقيسي', cm: 'سم', g: 'عايزة إيه؟', way1: 'هبعت مقاساتي', way2: 'خدوا المقاسات في المحل', name: 'الاسم', phone: 'واتساب', occ: 'المناسبة ومعادها', send: 'ابعتي الطلب', need: 'اكتبي اسمك ورقمك', ok: 'وصل طلبك! رقم الطلب', wa: 'ابعتي المقاسات وصورة الموديل على واتساب', done: 'مكتوب', tip: 'نصيحة: البسي هدوم خفيفة واستعيني بحد يساعدك.' },
  en: { kick: 'Your measurements', title: 'Measure yourself at home, <em>in simple steps.</em>', sub: 'Tap any point on the dress form to see how to measure it, then type the number. Or book and we measure you in the shop.', how: 'How to measure', cm: 'cm', g: 'What would you like?', way1: 'I\'ll send my measurements', way2: 'Measure me in the shop', name: 'Name', phone: 'WhatsApp', occ: 'Occasion and date', send: 'Send request', need: 'Add your name and number', ok: 'Request received! Ref.', wa: 'Send measurements and a design photo on WhatsApp', done: 'Done', tip: 'Tip: wear light clothes and ask someone to help you.' }
 };
 function form() {
  const lines = M.map(m => `<circle class="mp ${st.pt === m.id ? 'on' : ''} ${st.vals[m.id] ? 'ok' : ''}" data-mp="${m.id}" cx="${m.x}" cy="${m.y}" r="9"/>`).join('');
  return `<svg viewBox="0 0 200 300" role="img" aria-label="dress form"><path d="M100 22c-9 0-14 6-14 12v8c-16 3-30 8-34 14l8 4c2 10 8 22 8 36 0 12-6 22-6 30 0 10 8 18 8 30 0 10-14 40-22 92h104c-8-52-22-82-22-92 0-12 8-20 8-30 0-8-6-18-6-30 0-14 6-26 8-36l8-4c-4-6-18-11-34-14v-8c0-6-5-12-14-12z" class="fm"/>
   <path d="M66 92c22 6 46 6 68 0M70 140c20 5 40 5 60 0M66 190c22 6 46 6 68 0" class="ms"/><path d="M60 60l-6 100" class="ms"/><path d="M52 60c20-6 76-6 96 0" class="ms"/><path d="M48 60v240" class="ms dash"/>
   <rect x="94" y="0" width="12" height="22" class="st"/><rect x="70" y="292" width="60" height="6" rx="3" class="st"/>${lines}</svg>`;
 }
 function draw(ctx) {
  const l = L[ctx.lang], m = M.find(x => x.id === st.pt);
  ctx.$('#mgArt').innerHTML = form();
  ctx.$$('[data-mp]').forEach(c => c.addEventListener('click', () => { st.pt = c.dataset.mp; draw(ctx); ctx.$('#mg_' + st.pt).focus(); }));
  ctx.$('#mgHow').innerHTML = `<p class="kick">${l.how}</p><h3>${ctx.nm(m)}</h3><p>${ctx.lang === 'ar' ? m.hAr : m.hEn}</p>`;
  ctx.$$('.mg-in').forEach(e => e.classList.toggle('on', e.dataset.m === st.pt));
  ctx.$('#mgIns').hidden = st.way !== 'send';
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat mg-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="mg"><div class="mg-stage"><div class="mg-art" id="mgArt"></div><div class="mg-how" id="mgHow"></div><p class="mg-tip">${l.tip}</p></div>
   <div class="mg-ctl"><p class="mg-l">${l.g}</p><div class="mg-g">${G.map(g => `<button type="button" data-gg="${g.id}" class="${g.id === st.g ? 'on' : ''}">${ctx.nm(g)}</button>`).join('')}</div>
    <div class="mg-way">${[['send', l.way1], ['shop', l.way2]].map(([v, t]) => `<button type="button" data-way="${v}" class="${st.way === v ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="mg-ins" id="mgIns">${M.map(m => `<label class="mg-in" data-m="${m.id}"><span>${ctx.nm(m)}</span><div><input id="mg_${m.id}" inputmode="decimal" dir="ltr" value="${st.vals[m.id] || ''}" placeholder="0"><i>${l.cm}</i></div></label>`).join('')}</div>
    <label><span>${l.occ}</span><input id="mgOcc"></label>
    <div class="mg-2"><label><span>${l.name}</span><input id="mgName" autocomplete="name"></label><label><span>${l.phone}</span><input id="mgPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="mgSend">${l.send}</button><p class="err" id="mgErr" hidden>${l.need}</p><div class="mg-ok" id="mgOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   M.forEach(m => { const e = $('#mg_' + m.id); e.onfocus = () => { st.pt = m.id; draw(ctx); }; e.oninput = () => { st.vals[m.id] = e.value.replace(/[^\d.]/g, ''); ctx.$$(`[data-mp="${m.id}"]`).forEach(c => c.classList.toggle('ok', !!st.vals[m.id])); }; });
   ctx.$$('[data-gg]').forEach(b => b.onclick = () => { st.g = b.dataset.gg; ctx.$$('[data-gg]').forEach(x => x.classList.toggle('on', x === b)); });
   ctx.$$('[data-way]').forEach(b => b.onclick = () => { st.way = b.dataset.way; ctx.$$('[data-way]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   $('#mgSend').onclick = () => {
    const l = L[ctx.lang], n = $('#mgName').value.trim(), ph = $('#mgPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#mgErr').hidden = false; return; }
    $('#mgErr').hidden = true;
    const meas = st.way === 'send' ? M.filter(m => st.vals[m.id]).map(m => `${m.en} ${st.vals[m.id]}`).join(' · ') : '';
    const svc = st.g === 'alter' ? 'alter' : st.g;
    const it = ctx.DB.add({ name: n, phone: ph, services: [svc], date: ctx.DB.off(1), occ: $('#mgOcc').value.trim(), meas, fabric: st.g === 'alter' ? 'na' : 'client', status: meas ? 'measured' : 'new', source: 'website', notes: st.way === 'shop' ? 'Wants to be measured in the shop' : '' });
    $('#mgOk').hidden = false; $('#mgOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`zezo. tarzi request ${it.id}: ${G.find(g => g.id === st.g).en}${it.occ ? ', ' + it.occ : ''}. ${meas ? 'Measurements (cm): ' + meas : 'Please measure me in the shop.'} ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
