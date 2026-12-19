/* zezo. tarzi (Dokki) - demo content. English opens first.
   Photos: zezo. tarzi's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'tz', lang: 'en',
 name: { ar: 'zezo. tarzi', en: 'zezo. tarzi' }, sub: { ar: 'ترزي وتفصيل · الدقي', en: 'Tailor & alterations · Dokki' },
 title: { ar: 'zezo. tarzi | ترزي تفصيل وتعديل في الدقي', en: 'zezo. tarzi | Tailor and alterations in Dokki' },
 phone: '01111812860', phoneShow: '011 1181 2860', wa: '201111812860',
 soc: [['Facebook', 'https://www.facebook.com/share/19ddfTSmSi/'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=zezo.+tarzi+Dokki']],
 rating: '4.9', ratingTxt: { ar: '79 تقييمًا على جوجل', en: '79 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '79', ar: 'تقييمًا', en: 'reviews' }, { v: '3 AM', ar: 'مفتوح لحد', en: 'open until' }, { v: '6', ar: 'مقاسات من البيت', en: 'measurements from home' }],
 marquee: { ar: ['فساتين سواريه', 'تفصيل', 'تعديل', 'تقصير', 'تضييق', 'بالطو', 'أطقم', 'الدقي'], en: ['Evening dresses', 'Made to measure', 'Alterations', 'Hemming', 'Taking in', 'Coats', 'Sets', 'Dokki'] },
 hero: { mode: 'cine', wide: 'wdress-w', v: ['measure', 'sew', 'pin'] },
 cats: [{ id: 'make', ar: 'التفصيل', en: 'Made to measure' }, { id: 'fix', ar: 'التعديل', en: 'Alterations' }],
 services: [
  { id: 'evening', cat: 'make', v: 'wdress', ar: 'فستان سواريه تفصيل', en: 'Evening dress, made to measure', dAr: 'فستانك على مقاسك بالظبط، من الموديل والقماشة لحد آخر بروفة.', dEn: 'Your dress, cut exactly to you, from the design and fabric to the last fitting.', meta: [{ ar: 'بروفة أو اتنين', en: '1–2 fittings' }], incAr: ['أخذ المقاسات', 'بروفة', 'تشطيب يدوي'], incEn: ['Measurements', 'Fitting', 'Hand finishing'] },
  { id: 'coat', cat: 'make', v: 'form', ar: 'بالطو وجاكت', en: 'Coats & jackets', dAr: 'بالطوهات وجواكت بقصّة مظبوطة وتشطيب نضيف.', dEn: 'Coats and jackets with a precise cut and a clean finish.', meta: [{ ar: 'شتوي', en: 'Winter' }], incAr: ['قصة مظبوطة', 'بطانة', 'زراير وتشطيب'], incEn: ['Precise cut', 'Lining', 'Buttons and finishing'] },
  { id: 'abaya', cat: 'make', v: 'chalk', ar: 'فساتين يومية وأطقم', en: 'Day dresses & sets', dAr: 'فساتين وأطقم بالموديل اللي تحبيه وعلى مقاسك.', dEn: 'Dresses and sets in the style you love, to your measurements.', meta: [{ ar: 'بالطلب', en: 'Made to order' }], incAr: ['موديل من اختيارك', 'مقاسات', 'تشطيب'], incEn: ['Style of your choice', 'Measurements', 'Finishing'] },
  { id: 'alter', cat: 'fix', v: 'back', ar: 'تضييق وتوسيع', en: 'Take in & let out', dAr: 'نظبط الفستان أو البنطلون على جسمك كأنه متفصل ليكي.', dEn: 'We fit the dress or trousers to your body as if it were made for you.', meta: [{ ar: 'سريع', en: 'Fast' }], incAr: ['تضييق وسط', 'توسيع', 'ضبط الكتف'], incEn: ['Take in the waist', 'Let out', 'Shoulder fix'] },
  { id: 'hem', cat: 'fix', v: 'cut', ar: 'تقصير وتطويل', en: 'Hemming', dAr: 'تقصير فساتين وبناطيل وأكمام، بتشطيب ماينفعش يبان.', dEn: 'Hemming dresses, trousers and sleeves with an invisible finish.', meta: [{ ar: 'سريع', en: 'Fast' }], incAr: ['تقصير', 'أكمام', 'ديل الفستان'], incEn: ['Hems', 'Sleeves', 'Train'] },
  { id: 'fix', cat: 'fix', v: 'sew', ar: 'تصليح وتغيير سوستة', en: 'Repairs & zips', dAr: 'سوستة أو خياطة فاكة أو زرار، تتصلح بسرعة.', dEn: 'A zip, an open seam or a button, fixed fast.', meta: [{ ar: 'سريع', en: 'Fast' }], incAr: ['سوست', 'خياطة', 'زراير'], incEn: ['Zips', 'Seams', 'Buttons'] }
 ],
 works: [
  { v: 'measure', ar: 'المقاسات', en: 'Measuring', sAr: 'بدقة', sEn: 'Precisely' },
  { v: 'wdress', ar: 'البروفة', en: 'The fitting', sAr: 'على مقاسك', sEn: 'Made for you' },
  { v: 'chalk', ar: 'التخطيط', en: 'Marking', sAr: 'بالطباشير', sEn: 'With chalk' },
  { v: 'cut2', ar: 'القص', en: 'Cutting', sAr: 'قصة نضيفة', sEn: 'A clean cut' },
  { v: 'sew', ar: 'الماكينة', en: 'Sewing', sAr: 'غرزة غرزة', sEn: 'Stitch by stitch' },
  { v: 'pin', ar: 'التفاصيل', en: 'The details', sAr: 'دبوس دبوس', sEn: 'Pin by pin' }
 ],
 wall: [{ img: 'media/g7.jpg', ar: 'من شغلنا', en: 'Our work' }, { img: 'media/g4.jpg' }, { img: 'media/g3.jpg' }, { img: 'media/g0.jpg' }, { img: 'media/g6.jpg', ar: 'بالطو', en: 'Coat' }, { img: 'media/g2.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g1.jpg' }],
 why: [
  { ar: 'زي ما إنتي عايزة بالظبط', en: 'Exactly as you want it', dAr: 'زباينا بيقولوا: الشغل بيطلع زي ما طلبوه بالظبط كل مرة.', dEn: 'Customers say the work turns out exactly as they asked, every time.' },
  { ar: 'أسرع ترزي', en: 'The fastest tailor', dAr: 'شغل سريع من غير ما الدقة تقل.', dEn: 'Fast work without losing precision.' },
  { ar: 'مواعيد مظبوطة ونضافة', en: 'Punctual and neat', dAr: 'الميعاد ميعاد، والتشطيب نضيف جدًا.', dEn: 'On time, every time, with a very neat finish.' },
  { ar: 'لحد 3 الفجر', en: 'Open until 3 AM', dAr: 'خلصتي شغلك متأخر؟ إحنا لسه فاتحين.', dEn: 'Finished work late? We are still open.' }
 ],
 reviews: [
  { n: 'Maie Shalaby', native: true, en: 'Best tailor in town. Any alteration or even tailoring. Punctual and very neat.', ar: 'أحسن ترزي في البلد. أي تعديل أو حتى تفصيل. مواعيد مظبوطة ونضيف جدًا في شغله.' },
  { n: 'Hayat Azzam', native: true, en: 'Amazing work, turns out exactly as I want every time, and he\'s very cooperative and punctual. Highly recommend.', ar: 'شغل رائع، بيطلع زي ما أنا عايزة بالظبط كل مرة، ومتعاون جدًا ومواعيده مظبوطة. أنصح بيه.' },
  { n: 'Nada Hamid', native: true, en: 'Amazing experience, fastest tailor ever.', ar: 'تجربة رائعة، أسرع ترزي شفته.' },
  { n: 'Duaa Haider', native: true, en: 'Fast, very nice and accurate work. Highly recommend.', ar: 'سريع وشغله حلو جدًا ودقيق. أنصح بيه جدًا.' }
 ],
 visit: { addr: { ar: '2 شارع المدينة المنورة، الدقي، الجيزة', en: '2 El Madina El Monawwara St, Dokki, Giza' }, hours: { ar: 'السبت للخميس 12 الضهر – 3 الفجر · الجمعة 2 الضهر – 3 الفجر', en: 'Sat–Thu 12 PM – 3 AM · Fri 2 PM – 3 AM' }, map: 'https://www.google.com/maps/search/?api=1&query=zezo.+tarzi+Dokki', q: '30.0494231,31.2001093' },
 form: {
  svcLabel: { ar: 'محتاجة إيه؟', en: 'What do you need?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم الزيارة / البروفة', en: 'Visit / fitting day' },
   { k: 'time', type: 'times', opts: ['13:00', '15:00', '17:00', '19:00', '21:00', '23:00', '01:00'], ar: 'الساعة', en: 'Time' },
   { k: 'occ', ar: 'المناسبة ومعادها', en: 'Occasion and its date', ph: { ar: 'مثلًا: فرح يوم 15', en: 'e.g. a wedding on the 15th' } }
  ]
 },
 T: {
  ar: {
   slogan: 'ترزي تفصيل وتعديل في الدقي', navFeat: 'مقاساتك', navBook: 'احجزي بروفة',
   heroKick: 'ترزي وتفصيل · الدقي', heroTitle: 'فستانك على مقاسك، <em>زي ما تخيلتيه.</em>', heroSub: 'فساتين سواريه وبالطوهات وأطقم تفصيل، وتعديل سريع ودقيق، ومفتوحين لحد 3 الفجر. ابعتي مقاساتك من البيت أو احجزي بروفة.',
   heroCta: 'ابعتي مقاساتك', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'تفصيل وتعديل، <em>بدقة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في الورشة', wkTitle: 'من القماشة، <em>للبروفة الأخيرة.</em>',
   glKick: 'من شغلنا', glTitle: 'صور حقيقية <em>من zezo.</em>',
   whyKick: 'ليه zezo', whyTitle: '4.9 من 79: <em>أحسن ترزي في البلد.</em>',
   rvKick: 'آراء الزباين', rvTitle: '4.9 على <em>جوجل.</em>',
   bkKick: 'احجزي', bkTitle: 'بروفة أو تعديل، <em>في ميعادك.</em>', bkSub: 'ابعتي الطلب ونأكدلك على واتساب.',
   st1: 'اختاري الخدمة والميعاد', st2: 'نأكدلك على واتساب', st3: 'تعالي البروفة',
   fNotesPh: 'ابعتي صورة الموديل على واتساب، أو اكتبي التعديل المطلوب',
   viKick: 'العنوان', viTitle: 'في قلب <em>الدقي.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة zezo. tarzi على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Tailoring and alterations in Dokki', navFeat: 'Your measurements', navBook: 'Book a fitting',
   heroKick: 'Tailor & alterations · Dokki', heroTitle: 'Your dress, your size, <em>as you imagined it.</em>', heroSub: 'Made-to-measure evening dresses, coats and sets, plus fast, precise alterations, open until 3 AM. Send your measurements from home or book a fitting.',
   heroCta: 'Send your measurements', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Tailoring and alterations, <em>precisely.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In the workshop', wkTitle: 'From the fabric <em>to the final fitting.</em>',
   glKick: 'Our work', glTitle: 'Real photos <em>from zezo.</em>',
   whyKick: 'Why zezo', whyTitle: '4.9 from 79: <em>the best tailor in town.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'A fitting or an alteration, <em>at your time.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick the service and time', st2: 'We confirm on WhatsApp', st3: 'Come for your fitting',
   fNotesPh: 'Send a photo of the design on WhatsApp, or describe the alteration',
   viKick: 'Address', viTitle: 'In the heart of <em>Dokki.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from zezo. tarzi\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'ZT', start: 800, money: true,
  item: { ar: 'شغلانة', en: 'job' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'measured', ar: 'اتاخدت المقاسات', en: 'Measured' }, { id: 'sewing', ar: 'في الماكينة', en: 'Sewing' }, { id: 'fitting', ar: 'بروفة', en: 'Fitting' }, { id: 'done', ar: 'اتسلم', en: 'Delivered' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'sewing', 'fitting'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'لازم يخلص الأسبوع ده' : 'Due this week', I.filter(j => j.date >= DB.off(0) && j.date <= DB.off(7) && !['done', 'cancel'].includes(j.status)).length]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'walkin', 'repeat'],
  fields: [
   { k: 'occ', ar: 'المناسبة', en: 'Occasion', card: true },
   { k: 'meas', ar: 'المقاسات (سم)', en: 'Measurements (cm)', full: true },
   { k: 'fabric', type: 'select', ar: 'القماش', en: 'Fabric', opts: [{ v: 'client', ar: 'من الزبونة', en: 'Client\'s fabric' }, { v: 'shop', ar: 'من عندنا', en: 'Ours' }, { v: 'na', ar: 'تعديل', en: 'Alteration' }] },
   { k: 'size', grp: 'cust', ar: 'مقاسات محفوظة', en: 'Saved sizes' }
  ],
  blank: { fabric: 'client', source: 'walkin' },
  custCol: 'size',
  line: (j, h) => h.svN(j) + (j.occ ? ' · ' + j.occ : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد البروفة', en: 'Confirm fitting', text: `أهلًا ${j.name}، البروفة ${h.fmtD(j.date)} الساعة ${j.time || ''} في zezo. tarzi، 2 شارع المدينة المنورة، الدقي.` },
   { ar: 'جاهز', en: 'Ready', text: `أهلًا ${j.name}، ${h.svN(j)} جاهز! تقدري تعدي تستلمي في أي وقت لحد 3 الفجر.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm fitting', text: `Hi ${j.name}, your fitting is ${h.fmtD(j.date)} at ${j.time || ''} at zezo. tarzi, 2 El Madina El Monawwara St, Dokki.` },
   { ar: 'جاهز', en: 'Ready', text: `Hi ${j.name}, your ${h.svN(j)} is ready! Pick it up any time until 3 AM.` }
  ],
  follow: { days: 4, ar: 'شكر وطلب تقييم', en: 'Thanks + review', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, we hope you shine at your ${j.occ || 'occasion'}! A photo and a quick Google review would make our day.` : `أهلًا ${j.name}، يارب تكوني أحلى واحدة في ${j.occ || 'المناسبة'}! صورة وتقييم صغير على جوجل هيفرحونا جدًا.` },
  print: { ar: 'كارت الشغلانة', en: 'Job card' },
  T: {
   ar: { newItem: '+ شغلانة جديدة', v_board: 'الشغل', s_board: 'من المقاسات للتسليم', v_agenda: 'البروفات', s_agenda: 'البروفات والتسليمات', bySvc: 'الأكثر طلبًا', d_info: 'الشغلانة' },
   en: { newItem: '+ New job', v_board: 'Jobs', s_board: 'From measurements to delivery', v_agenda: 'Fittings', s_agenda: 'Fittings and deliveries', d_info: 'Job' }
  },
  seed: [
   { name: 'Hala Amin', phone: '01011223344', services: ['evening'], d: 0, time: '21:00', status: 'fitting', occ: 'Sister\'s wedding (26th)', meas: 'Bust 92 · Waist 72 · Hips 98 · Length 150', fabric: 'shop', source: 'instagram', total: 6500, paid: 3000 },
   { name: 'Doaa Samir', phone: '01122334455', services: ['hem', 'alter'], d: 0, time: '19:00', status: 'sewing', occ: 'Engagement', fabric: 'na', source: 'repeat', total: 450, paid: 0, size: 'S/M, height 162' },
   { name: 'Mai Shokry', phone: '01233445566', services: ['coat'], d: 3, time: '23:00', status: 'measured', occ: 'Winter', meas: 'Shoulder 39 · Sleeve 60 · Length 110', fabric: 'client', source: 'facebook', total: 2800, paid: 1000 },
   { name: 'Shahd Kamel', phone: '01544556677', services: ['evening'], d: 1, time: '17:00', status: 'new', occ: 'Graduation', source: 'website' },
   { name: 'Nadia Fouad', phone: '01066778899', services: ['fix'], d: 0, time: '01:00', status: 'new', fabric: 'na', source: 'walkin', notes: 'Zip on an evening dress' },
   { name: 'Rana Lotfy', phone: '01277889900', services: ['abaya'], d: 5, status: 'measured', occ: 'Eid', meas: 'Bust 96 · Length 145', fabric: 'shop', source: 'whatsapp', total: 1800, paid: 900 },
   { name: 'Yara Hesham', phone: '01188990011', services: ['evening'], d: -5, status: 'done', occ: 'Henna night', fabric: 'shop', source: 'instagram', total: 5800, paid: 5800 },
   { name: 'Mona Adel', phone: '01099001122', services: ['alter'], d: -4, status: 'done', fabric: 'na', source: 'google', total: 300, paid: 300 },
   { name: 'Salma Nabil', phone: '01200112233', services: ['hem'], d: -1, status: 'cancel', fabric: 'na', source: 'website' }
  ]
 }
};
